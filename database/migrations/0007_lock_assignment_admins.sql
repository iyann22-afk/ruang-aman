-- =====================================================================
-- 0007_lock_assignment_admins.sql
-- Harden atomic assignment against concurrent admin deactivation/role changes.
-- =====================================================================

CREATE OR REPLACE FUNCTION public.assign_report_with_history(
    p_report_id UUID,
    p_assigned_admin_id UUID DEFAULT NULL,
    p_assigned_by_admin_id UUID DEFAULT NULL,
    p_notes TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
DECLARE
    v_report RECORD;
    v_assigned_admin RECORD;
    v_assigner_admin RECORD;
    v_result JSONB;
BEGIN
    -- Serialize concurrent assignments to the same report.
    SELECT * INTO v_report
    FROM public.reports
    WHERE id = p_report_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'REPORT_NOT_FOUND: Laporan tidak ditemukan'
            USING ERRCODE = 'P0010';
    END IF;

    -- Hold a shared row lock until transaction end. Concurrent changes to
    -- is_active/role must wait until this assignment has committed or rolled back.
    IF p_assigned_admin_id IS NOT NULL THEN
        SELECT id, is_active, role
        INTO v_assigned_admin
        FROM public.admins
        WHERE id = p_assigned_admin_id
        FOR SHARE;

        IF NOT FOUND OR v_assigned_admin.is_active IS DISTINCT FROM TRUE THEN
            RAISE EXCEPTION 'ADMIN_NOT_FOUND_OR_INACTIVE: Petugas yang ditugaskan tidak ditemukan atau tidak aktif'
                USING ERRCODE = 'P0011';
        END IF;

        IF v_assigned_admin.role IS DISTINCT FROM 'counselor' THEN
            RAISE EXCEPTION 'ADMIN_ROLE_INVALID: Laporan hanya dapat ditugaskan kepada Guru BK / Konselor'
                USING ERRCODE = 'P0013';
        END IF;
    END IF;

    -- Lock and validate the actor as well so their active/role state cannot
    -- change midway through the audit transaction.
    IF p_assigned_by_admin_id IS NOT NULL THEN
        SELECT id, is_active, role
        INTO v_assigner_admin
        FROM public.admins
        WHERE id = p_assigned_by_admin_id
        FOR SHARE;

        IF NOT FOUND OR v_assigner_admin.is_active IS DISTINCT FROM TRUE THEN
            RAISE EXCEPTION 'ASSIGNER_NOT_FOUND_OR_INACTIVE: Petugas penugasan tidak ditemukan atau tidak aktif'
                USING ERRCODE = 'P0012';
        END IF;

        IF v_assigner_admin.role NOT IN ('super_admin', 'case_manager') THEN
            RAISE EXCEPTION 'ASSIGNER_ROLE_INVALID: Hanya Super Admin dan Case Manager yang dapat menugaskan laporan'
                USING ERRCODE = 'P0014';
        END IF;
    END IF;

    UPDATE public.reports
    SET assigned_admin_id = p_assigned_admin_id,
        updated_at = NOW()
    WHERE id = p_report_id;

    INSERT INTO public.report_assignment_histories (
        id, report_id, assigned_admin_id, assigned_by_admin_id, notes, created_at
    ) VALUES (
        gen_random_uuid(), p_report_id, p_assigned_admin_id,
        p_assigned_by_admin_id, p_notes, NOW()
    );

    SELECT row_to_json(r)::JSONB INTO v_result
    FROM public.reports r
    WHERE r.id = p_report_id;

    RETURN v_result;
END;
$$;

REVOKE ALL ON FUNCTION public.assign_report_with_history(UUID, UUID, UUID, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.assign_report_with_history(UUID, UUID, UUID, TEXT) FROM anon;
REVOKE ALL ON FUNCTION public.assign_report_with_history(UUID, UUID, UUID, TEXT) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.assign_report_with_history(UUID, UUID, UUID, TEXT) TO service_role;

-- Run in Supabase SQL Editor if public.tasks.is_all_day is an integer column.
-- Existing 0/1 values become false/true. Safe to rerun after conversion.
DO $$
DECLARE
    column_type text;
BEGIN
    SELECT data_type INTO column_type
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'tasks' AND column_name = 'is_all_day';

    IF column_type IN ('smallint', 'integer', 'bigint') THEN
        IF EXISTS (SELECT 1 FROM public.tasks WHERE is_all_day NOT IN (0, 1)) THEN
            RAISE EXCEPTION 'is_all_day contains values other than 0 and 1';
        END IF;
        ALTER TABLE public.tasks ALTER COLUMN is_all_day DROP DEFAULT;
        ALTER TABLE public.tasks
            ALTER COLUMN is_all_day TYPE boolean
            USING COALESCE(is_all_day = 1, false);
        ALTER TABLE public.tasks ALTER COLUMN is_all_day SET DEFAULT false;
        ALTER TABLE public.tasks ALTER COLUMN is_all_day SET NOT NULL;
    END IF;
END $$;

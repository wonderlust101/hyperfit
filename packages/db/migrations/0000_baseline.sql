-- Primary keys default to uuidv7(), which Postgres 18 added
DO $$
BEGIN
  IF current_setting('server_version_num')::int < 180000 THEN
    RAISE EXCEPTION 'HyperFit needs Postgres 18 or later (uuidv7), found %', version();
  END IF;
END $$;

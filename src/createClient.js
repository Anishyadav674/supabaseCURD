import { createClient } from "@supabase/supabase-js";


export const supabase= createClient(
    "https://vzjodjusubbxohpqwvmz.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ6am9kanVzdWJieG9ocHF3dm16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4MTQxMzksImV4cCI6MjA3OTM5MDEzOX0.voO98lSgKFPLIzLtfeGHlLJPagPD1PrlTpOIExvx0AA"
    )
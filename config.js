var SUPABASE_URL = 'https://lqlujeeusngmoljnpscv.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxxbHVqZWV1c25nbW9sam5wc2N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyNjUwNDAsImV4cCI6MjA5OTg0MTA0MH0.KSdS1foKqqqCkZx_MwAuoGSaHCvBeXkM2uRVye3Sb0c';

var APP_CONFIG = {
    name: 'POS System',
    roles: {
        ADMIN: 'admin',
        CASHIER: 'cashier',
        MANAGER: 'manager'
    },
    routes: {
        admin: 'admin-dashboard.html',
        cashier: 'pos.html',
        manager: 'admin-dashboard.html'
    }
};

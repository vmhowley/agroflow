
import { createClient } from '@supabase/supabase-js';

// Testing the new key provided by user
const supabaseUrl = 'https://gvrqnyybvdhrjobuciyv.supabase.co';
const supabaseKey = 'sb_publishable_JzKiWi3jSfEkgCF_VIhvlQ_PA-NtMAh';

console.log("Testing with:");
console.log("URL:", supabaseUrl);
console.log("Key:", supabaseKey);

try {
    const supabase = createClient(supabaseUrl, supabaseKey);

    async function testConnection() {
        console.log("Attempting query...");
        const { data, error } = await supabase.from('productos').select('*').limit(1);

        if (error) {
            console.error("❌ Connection Failed:", error.message);
        } else {
            console.log("✅ Connection Successful!");
            console.log("Data:", data);
        }
    }

    testConnection();
} catch (e) {
    console.error("❌ Setup Failed:", e.message);
}

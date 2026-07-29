const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');

cloudinary.config({
    cloud_name: 'dzuua38cd',
    api_key: '547389926285277',
    api_secret: 'S8zrvo_MfcBl5vjx_hQJeXI4AQU'
});

const imagesDir = path.join(__dirname, '../public/images');

// Mobile hero portrait images
const mobileHeroItems = [
    { file: 'hero/mobile/oppobrands-mobile.png', name: 'oppobrands-mobile' },
    { file: 'hero/mobile/samsungbrand-mobile.png', name: 'samsungbrand-mobile' },
    { file: 'hero/mobile/vivobrand-mobile.png', name: 'vivobrand-mobile' },
    { file: 'hero/mobile/h1-mobile.png', name: 'h1-mobile' },
];

// Service images
const serviceItems = [
    { file: 'services/mobile-sales.jpg', name: 'mobile-sales' },
    { file: 'services/repair-service.jpg', name: 'repair-service' },
    { file: 'services/accessories.jpg', name: 'accessories' },
];

async function uploadAll() {
    console.log('🚀 Starting upload...');

    // Upload mobile hero portraits
    console.log('\n📱 Uploading mobile hero images...');
    for (const item of mobileHeroItems) {
        const filePath = path.join(imagesDir, item.file);
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ File not found: ${filePath} — skipping`);
            continue;
        }
        try {
            const result = await cloudinary.uploader.upload(filePath, {
                folder: 'vinayaka-mobiles/hero/mobile',
                public_id: item.name,
                overwrite: true,
                resource_type: 'auto'
            });
            console.log(`✅ ${item.name} → ${result.secure_url}`);
        } catch (err) {
            console.error(`❌ Failed: ${item.file}`, err.message);
        }
    }

    // Upload service images
    console.log('\n🔧 Uploading service images...');
    for (const item of serviceItems) {
        const filePath = path.join(imagesDir, item.file);
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ File not found: ${filePath} — skipping`);
            continue;
        }
        try {
            const result = await cloudinary.uploader.upload(filePath, {
                folder: 'vinayaka-mobiles/services',
                public_id: item.name,
                overwrite: true,
                resource_type: 'auto'
            });
            console.log(`✅ ${item.name} → ${result.secure_url}`);
        } catch (err) {
            console.error(`❌ Failed: ${item.file}`, err.message);
        }
    }

    console.log('\n✨ All uploads complete!');
}

uploadAll();
```

---

Make sure your files exist at these paths first:
```
public / images / hero / mobile / oppobrands - mobile.png
public / images / hero / mobile / samsungbrand - mobile.png
public / images / hero / mobile / vivobrand - mobile.png
public / images / hero / mobile / h1 - mobile.png
public / images / services / mobile - sales.jpg
public / images / services / repair - service.jpg
public / images / services / accessories.jpg
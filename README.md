# SMART EQ PRO

**Intelligent Audio Equalizer & Sound Optimization System** ปรับเสียงเพลงแบบ Real-time ในเบราว์เซอร์ ด้วย EQ 31 แบนด์, Parametric EQ, Auto EQ และระบบเสริมเสียง ประมวลผลในเครื่องทั้งหมด ไม่มี Server ไม่บันทึกและไม่ส่งเสียงออกไปที่ใด

## 1. ติดตั้ง
ติดตั้ง Node.js 22 LTS ขึ้นไปจาก https://nodejs.org แล้วรันในโฟลเดอร์โปรเจกต์ `npm install`

## 2. เปิด Localhost
`npm run dev` แล้วเปิด URL ที่แสดง

## 3. Build
| คำสั่ง | ผล |
|---|---|
| `npm run build` | รุ่นเต็ม ติดตั้งเป็น PWA ได้ อยู่ใน `dist/` |
| `npm run build:single` | ไฟล์เดียว `single/index.html` อัปโหลดขึ้นเว็บใดก็ได้ แต่ติดตั้งเป็น PWA ไม่ได้ |
| `npm test` | Unit tests |
| `npm run test:browser` | ทดสอบใน Chrome จริง (ต้องมี Python และ `pip install playwright`) |
| `python3 tests/browser/embedded.py single/index.html` | ทดสอบไฟล์เดียวในพรีวิวและแบบ `file://` |

## 4. Upload GitHub
สร้าง repository เปล่าที่ https://github.com/new แล้วรัน

```bash
git init -b main
git add .
git commit -m "SMART EQ PRO"
git remote add origin https://github.com/<ชื่อผู้ใช้>/<ชื่อ-repo>.git
git push -u origin main
```

## 5. เปิด GitHub Pages
- **โปรเจกต์เต็ม:** Settings > Pages > Source เลือก **GitHub Actions** ทุกครั้งที่ push ไป `main` ระบบจะ test, build และ deploy ให้ Base Path ตั้งตามชื่อ repository อัตโนมัติ หากรอบแรกไม่ผ่านเพราะยังไม่ได้เปิด Pages ให้กด Re-run ในแท็บ Actions
- **ไฟล์เดียว:** อัปโหลดเฉพาะ `index.html` จาก `build:single` แล้วเลือก **Deploy from a branch** `main` กับ `/ (root)`

อย่าใส่สองแบบใน repository เดียวกัน

## 6. ติดตั้ง PWA (รุ่นเต็มเท่านั้น)
Chrome / Edge กดไอคอนติดตั้งในแถบที่อยู่, Android เมนู ⋮ > ติดตั้งแอป, iPadOS Share > Add to Home Screen

## 7. เลือก Audio Input / Output
กด **เลือกเสียง** ที่แถบด้านล่าง
- **ไฟล์เพลง:** MP3, WAV, FLAC, AAC ตามที่เบราว์เซอร์รองรับ
- **แท็บเบราว์เซอร์:** เช่น YouTube ใช้ Chrome หรือ Edge บนคอมพิวเตอร์ เลือกแท็บแล้วเปิด “แชร์เสียงของแท็บด้วย” เสียงเดิมจะเงียบลงและออกผ่านโปรแกรมแทน บริการที่ป้องกันลิขสิทธิ์บางแห่งอาจไม่ส่งเสียงมา
- **ไมโครโฟน / Line In / USB Audio:** เลือกในหน้าอุปกรณ์เสียง ต้องยืนยันก่อนเสียงออกลำโพงเพื่อกันเสียงหอน

เลือก Output ได้ในหน้าอุปกรณ์เสียง หากเบราว์เซอร์รองรับ

## 8. ใช้งาน Auto EQ
1. เปิดเพลงให้เล่นอยู่ แล้วไปหน้า Auto EQ
2. เลือกสไตล์ที่อยากได้และความแรง
3. กด **AUTO EQ** ระบบฟังเสียงต้นฉบับ 10 วินาที
4. ดูลักษณะเสียงเดิมและค่าที่จะปรับ ระหว่างนี้ได้ยินผลแล้วแต่ยังไม่บันทึก
5. กด Compare เพื่อเทียบ แล้ว Apply หรือ Cancel

Auto EQ คำนวณจากระดับเสียง 1/3 Octave เทียบกับโทนเฉลี่ยของงานบันทึกเสียงทั่วไป (ค่าประมาณที่กำหนดไว้ใน `autoeq.ts`) ผลเดิมเสมอเมื่อเสียงเดิม เพิ่มไม่เกิน +4 dB ลดไม่เกิน −6 dB (รวมสไตล์แล้ว +6 / −9) และไม่เพิ่มย่านที่ไม่มีเสียงจริง มัน**ไม่รู้**ว่าต้นฉบับควรเป็นอย่างไร และ**ไม่ได้**แก้การตอบสนองของหูฟัง

## 9. แก้ปัญหาเสียง
| อาการ | วิธีแก้ |
|---|---|
| ไม่มีเสียงออก | ดูแถบ Output ถ้าขยับให้ตรวจ Output Device และเสียงของเครื่อง ถ้าไม่ขยับให้ดู Mute, Master และ Emergency Mute |
| เสียงซ้อนสองชั้น | ปิดเสียงต้นทาง หรือปิด Direct Monitor ที่ USB Interface |
| เสียงกระตุก | ตั้งค่า > Buffer แบบเสถียร และปิดแท็บอื่น |
| เสียงเบาลงเมื่อเพิ่ม EQ | เป็นการทำงานของ Auto Headroom เพื่อไม่ให้เสียงแตก เพิ่ม Master ชดเชยได้ |
| ไมโครโฟนใช้ไม่ได้ | กดไอคอนข้างที่อยู่เว็บ > Microphone > Allow และต้องเปิดผ่าน HTTPS หรือ localhost |

## ปรับเทียบอุปกรณ์
แยกจาก Auto EQ โดยสิ้นเชิง
- **Import:** REW (.txt), AutoEq (CSV, GraphicEQ, ParametricEQ) หรือตารางความถี่กับ dB
- **วัดด้วยไมโครโฟน:** สำหรับลำโพงเท่านั้น ใช้ Sweep หรือ Pink Noise ผลรวมการตอบสนองของไมค์ไว้ด้วย
- รายชื่อรุ่นในโปรแกรมมีเพียงชื่อ ไม่มีค่าชดเชยสำเร็จรูป เพราะไม่มีข้อมูลวัดที่ยืนยันได้

## ข้อจำกัด
- ปรับได้เฉพาะเสียงที่ส่งเข้าโปรแกรม ไม่ใช่เสียงทั้งระบบ
- ทดสอบแล้วใน Chrome บน Linux เท่านั้น ยังไม่ได้ทดสอบกับ Safari, Firefox, Android, iPad หรืออุปกรณ์ USB และ Bluetooth จริง
- เสียงจากแท็บใช้ไม่ได้ใน Safari, Firefox และมือถือ
- Limiter คุม sample peak ไม่ใช่ true peak
- ค่า LUFS บนหน้าจอเป็นค่าเฉลี่ยเคลื่อนที่ ใช้เทียบได้ แต่ไม่ใช่การวัดเพื่อส่งงานออกอากาศ

## Audio Chain
```
Input > Input Gain > [Auto Headroom > High Pass > 31-Band > Parametric > Device Correction > Bass > Vocal > Treble > Loudness > Compressor > Stereo > Soft Clipper] > A/B > Output Gain > Limiter > Master > Output
```
- **31-Band ตรงกับสไลเดอร์:** แบนด์ข้างเคียงของ Graphic EQ ปกติจะเสริมกันจนเกินค่าที่ตั้ง โปรแกรมแก้สมการหาค่าฟิลเตอร์ให้เส้นจริงผ่านสไลเดอร์ (`filters/graphic.ts`)
- **กราฟกับเสียงมาจากข้อมูลชุดเดียวกัน** (`filters/curve.ts`)
- **A/B** เฟดสลับ 10 ms และลดตัวที่ดังกว่าลงให้ความดังเท่ากัน
- **ใช้ Compressor และ Limiter ที่เขียนเอง** ใน AudioWorklet แทน `DynamicsCompressorNode` เพราะตัวนั้นเพิ่ม Makeup Gain เองและไม่รับประกันเพดาน

## พัฒนาต่อเป็น Desktop (System Audio)
`src/audio/dsp`, `filters`, `dynamics`, `analyzer` และ `calibration` (ยกเว้น `runner.ts`) ไม่ผูกกับเบราว์เซอร์ หากต้องการปรับเสียงทั้งระบบ:
1. **Electron:** ห่อ `dist/` แล้วเพิ่มแหล่งเสียงแบบ loopback เป็น `SourceKind` ใหม่ใน `AudioEngine.ts`
2. **Tauri + Rust:** ใช้ WASAPI loopback บน Windows หรือ virtual audio device บน macOS แล้วพอร์ต DSP โดยใช้ `tests/unit` เป็นเกณฑ์เทียบ

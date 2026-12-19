// แก้ไข เพิ่ม หรือลบรายชื่อน้องในไฟล์นี้ได้เลย
const STUDENTS = [
  {
    studentName: "1.แทน (จตุภัทร โพธิสาราช)",
    dormName: "Aj mantion ",
    room: "ตึก B 2/211",
    lat: 13.725375148326101,  
    lng: 100.76434263120561,
    img: " "
  },
  {
    studentName: "2.ชะเอม (ปัทมพร พรหมโสภา)",
    dormName: "AJ Park",
    room: "B3 202",
    lat: 13.727022917475542, 
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "3.เต่า (กันตภณ ธนูธรรม)",
    dormName: "AJ Park",
    room: "B12-109",
    lat: 13.727022917475542, 
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "4.หนุ่ย (นิวัฒน์ มาลา)",
    dormName: "AJ Park",
    room: "A5-01/112",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "5.ไนกี้ (อภิรักษ์ วรรณประสาท)",
    dormName: "AJ Park",
    room: "B7-107",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "6.ท็อป (เนติภัทร อุทากิจ)",
    dormName: "AJ Park",
    room: "A1-106",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "7.เก้า (ธนากร สาทรราษฎร์)",
    dormName: "AJ Park",
    room: "B4-407",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "8.ปลื้ม (นรวิชญ์ พนาวัน)",
    dormName: "AJ Park",
    room: "C22-211",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "9.แอล (วิภพ ทรงพุฒิ)",
    dormName: "AJ Park",
    room: "บ้านพัก / ca18 มีรูมเมท เบอร์ติดต่อ 0647649309 แอล",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "10.กร (ศุภากร บุญประคอง)",
    dormName: "AJ Park",
    room: "B19-107",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "11.พีพี (พีรภาส เรืองฉาย)",
    dormName: "AJ Park",
    room: "C10-408",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "12.เบ้ด (ถิรวิทย์ ศิริคำ)",
    dormName: "AJ Park",
    room: "C15-212",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "13.พีเจ (อภิวัชร์   คชเกษตริน)",
    dormName: "AJ Park",
    room: "ถามข้อมูลกับดาต้า",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "14.ก็อต (จิรโรจน์ สุรภาพเดรียงไกร)",
    dormName: "AJ Park",
    room: "B19-206",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "15.ออกัส (พณภัฒน์ สุทธิวารี)",
    dormName: "AJ Park",
    room: "c22 303",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "16.แคน (ณัฐพล มีสติ)",
    dormName: "AJ Park",
    room: "B4-211",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "17.จัสติน (ตฤณ กิจถาวรวงศ์)",
    dormName: "AJ Park",
    room: "B19-308",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "18.ไบร์ท (วรพล ทารัตน์)",
    dormName: "A&J Mansion",
    room: "ถามข้อมูลกับดาต้า",
    lat: 13.72549026854244, 
    lng: 100.7643500675296,
    img: " "
  },
   {
    studentName: "19.ออกัส (สรวิชญ์ หินแก้ว)",
    dormName: "A&J Mansion",
    room: "ถามข้อมูลกับดาต้า",
    lat: 13.72549026854244, 
    lng: 100.7643500675296,
    img: " "
  },
  {
    studentName: "20.จี้ (ศุภิสรา มณีจุรัส)",
    dormName: "A&J Mansion",
    room: "RNP/03/311 ตึก 5",
    lat: 13.72549026854244, 
    lng: 100.7643500675296,
    img: " "
  },
  {
    studentName: "21.ว่าน (ปัณณวัฒน์ มีสีบู)",
    dormName: "BB Court",
    room: " ตึก3 /05/10",
    lat: 13.726552710809104, 
    lng: 100.76367126941885,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0Sund1-x-zWLmFHCHNUGYWKtQRNjatimPsdZkIdS13g&s"
  },
  {
    studentName: "22.กอล์ฟ (ทยากร รัตนทอง)",
    dormName: "BB Court",
    room: "ตึก2 ชั้น2 ห้อง12",
    lat: 13.726552710809104, 
    lng: 100.76367126941885,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0Sund1-x-zWLmFHCHNUGYWKtQRNjatimPsdZkIdS13g&s"
  },
  {
    studentName: "23.โดม (ภูวดล เหมือนเพชร)",
    dormName: "Jia Jia Place",
    room: "ชั้น 6 ห้อง 604",
    lat: 13.7254523145025, 
    lng: 100.76533518261716,
    img: "https://lh5.googleusercontent.com/uS8IMM2uuJbteqlGriPCyjuGTI_QQAcyyubh21qFiqpY8B0ryVcDunmd7JRMUeqI=w408-h306-k-no"
  },
  {
    studentName: "24.พงษ์ (สุทธิพงษ์ มาลัยแก้ว)",
    dormName: "Jia Jia Place",
    room: "04/1405",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh5.googleusercontent.com/uS8IMM2uuJbteqlGriPCyjuGTI_QQAcyyubh21qFiqpY8B0ryVcDunmd7JRMUeqI=w408-h306-k-no"
  },
  {
    studentName: "25.แสตมป์ (ภัทรดนัย หนุนภักดี)",
    dormName: "RNP Place",
    room: "Rnp place/01/101 ตึกตรงทางเข้า ขาออก มีเมทมาร่วมงานด้วยกัน เบอร์ 26",
    lat: 13.727549454631285, 
    lng: 100.76456317745036,
    img: " "
  },
  {
    studentName: "26.ภูมิ (ภทร จิตระวงศ์)",
    dormName: "RNP Place",
    room: "Rnp place/01/101 ตึกตรงทางเข้า ขาออก มีเมทมาร่วมงานด้วยกัน เบอร์ 25",
    lat: 13.727549454631285, 
    lng: 100.76456317745036,
    img: " "
  },
  {
    studentName: "27.ปลื้ม (ณัฐวัฒน์ อุทัยรุ่งรัศมี)",
    dormName: "U-Place",
    room: "ถามข้อมูลกับดาต้า",
    lat: 13.725414166381553, 
    lng: 100.76449196941887,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLeXmPQCvsyHmG-MAey3ScjepE3-7OMafctvFEfs8SpYasFq1Dmj1k0vuSlQDdT3vfTFWVR2Dm9X8P0gEcPo_Spi4Wei6XAqvtEf8R7dXDTbtEE3hCK0qYvKb7qxkEjBMWJZexeOWw=w494-h240-k-no"
  },
  {
    studentName: "28.นอร์ท (อภิชา เปลี่ยนเจริญ)",
    dormName: "U-Place",
    room: "ถามข้อมูลกับดาต้า",
    lat: 13.725414166381553, 
    lng: 100.76449196941887,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLeXmPQCvsyHmG-MAey3ScjepE3-7OMafctvFEfs8SpYasFq1Dmj1k0vuSlQDdT3vfTFWVR2Dm9X8P0gEcPo_Spi4Wei6XAqvtEf8R7dXDTbtEE3hCK0qYvKb7qxkEjBMWJZexeOWw=w494-h240-k-no"
  },
  {
    studentName: "29.เนส (อัครชัย ไชยอาจ)",
    dormName: "U-Place",
    room: "U-place/02/B10 ตึก 11 ห้อง10  ชั้น 2",
    lat: 13.725414166381553, 
    lng: 100.76449196941887,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLeXmPQCvsyHmG-MAey3ScjepE3-7OMafctvFEfs8SpYasFq1Dmj1k0vuSlQDdT3vfTFWVR2Dm9X8P0gEcPo_Spi4Wei6XAqvtEf8R7dXDTbtEE3hCK0qYvKb7qxkEjBMWJZexeOWw=w494-h240-k-no"
  },
  {
    studentName: "30.ไม้ (นภพล สกุลพิมล)",
    dormName: "U-Place",
    room: "Uplaceตึก3/01/3105 ",
    lat: 13.725414166381553, 
    lng: 100.76449196941887,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLeXmPQCvsyHmG-MAey3ScjepE3-7OMafctvFEfs8SpYasFq1Dmj1k0vuSlQDdT3vfTFWVR2Dm9X8P0gEcPo_Spi4Wei6XAqvtEf8R7dXDTbtEE3hCK0qYvKb7qxkEjBMWJZexeOWw=w494-h240-k-no"
  },
  {
    studentName: "31.แบงค์ (รติบดี ดวงจักร์)",
    dormName: "U-Place",
    room: "Uplaceตึก8/03/8307",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "32.ฟิล์ม (ก้องภพ ย่ำรุ่ง)",
    dormName: "U-Place",
    room: "อาคาร 3 ชั้น 4 ห้อง 3408",
    lat: 13.727022917475542,
    lng: 100.76681659615508,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLe8jq2pehxim44vVzYQ2GOHTFwsZ02lIXrdmF6_OSi5fbgWm7TyHR8-QS8FvNfLZhuXKoRjP0gWsqLoL90BdtIoF5ZaSjfFYJnzq4jbXXwaClljYwYF73APPI_QvqTdlP7wUXHjpg=w408-h272-k-no"
  },
  {
    studentName: "33.นิวตัน (ณฐธรรมม์ สิริชัยยุมงคล)",
    dormName: "White Oak",
    room: "White oak/02/204",
    lat: 13.726775322751768, 
    lng: 100.76460532339618,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLfJnWY9bwHX7SlvSgibcjOK1EqO3Hs3P7NnIbNj0HV42hptxOVspl4tRHFbU-INR_RVi7mnGuWQMey3RDj9EkvKTJk_0B2AuS9-DOdgi48ceLA5gb0Gi4tvafbVqwq1RGWD9Huy=w408-h306-k-no"
  },
  {
    studentName: "34.ปอน (นิติธร รักษาชนม์)",
    dormName: "ทริปเปิล เอ เพลส 2",
    room: "ทริปเปิล เอเพลส 2/01/108",
    lat: 13.725948702886942, 
    lng: 100.76404909825462,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=DgbAQuxAuX7pbSgesuJflg&cb_client=search.gws-prod.grass&w=408&h=240&yaw=271.37338&pitch=2.4379084&thumbfov=100"
  },
  {
    studentName: "35.เท็น (ญาณิน บุญโอภาศ)",
    dormName: "ภัทรสลิลโฮม",
    room: "หอภัทรสลิลโฮม ถามห้องน้องให้ชัดเจน",
    lat: 13.727424965665385, 
    lng: 100.76546148291308,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0OlWJDHsxLquvw0qQeK6BSap9gK-m35VazJ219lygsQ&s=10"
  },
  {
    studentName: "36.โอม (นายฐิติปกรณ์ นนทแก้ว)",
    dormName: "เอ็นจอยเพลส",
    room: "เอนจอยเพลส ตึกc ชั้น5 ห้อง501 รูมเมท0653493964 เบสท์",
    lat: 13.726697498868058,
    lng: 100.76398227339683,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=iqTQW_l9za9LaMfyh7ql5g&cb_client=search.gws-prod.grass&w=408&h=240&yaw=299.08527&pitch=0&thumbfov=100"
  },
  {
    studentName: "37.แทน (ชิษณุพงศ์ สุขเกษม)",
    dormName: "แสงวัฒนาแมนชั่น",
    room: "แสงวัฒนาแมนชั่น/03/1307",
    lat: 13.726721708695415, 
    lng: 100.76419024134476,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLfeDnzDe09uqQKcGo_SS_p41k3-cMCdLxF8UOZBgcrK44QjqYJiV51HGq1K6h2u5ODFbDrWBUQXEdYH_tJJap-Pnq4lDy1mglghY3Y-qlGUI3rqQ3ELwisuagceVXAsNCMT0rjB=w408-h544-k-no"
  },
  {
    studentName: "38.ภู (ศุภเศรษฐ์ ติละ)",
    dormName: "แสงวัฒนาแมนชั่น",
    room: "หอแสงวัฒนา แมนชั่น ชั้น 4 ห้อง 2405",
    lat: 13.726721708695415, 
    lng: 100.76419024134476,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLfeDnzDe09uqQKcGo_SS_p41k3-cMCdLxF8UOZBgcrK44QjqYJiV51HGq1K6h2u5ODFbDrWBUQXEdYH_tJJap-Pnq4lDy1mglghY3Y-qlGUI3rqQ3ELwisuagceVXAsNCMT0rjB=w408-h544-k-no"
  },
  {
    studentName: "39.นนท์ (วรพล ทองขุนดำ)",
    dormName: "2 Son",
    room: "2son ซอยหอใหม่ ตึกสีน้ำเงิน ห้อง1504 ชั้น5",
    lat: 13.72567619874603, 
    lng: 100.76536874809207,
    img: "https://scontent.fbkk2-7.fna.fbcdn.net/v/t39.30808-6/913392689_1962715334943960_6076994923824173591_n.avif?stp=dst-jpg_tt6&cstp=mx955x470&ctp=s955x470&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=ftoR9unUpZMQ7kNvwE3qwuk&_nc_oc=Adryakh8Seaj0EcBX3R9fDXMjruQkQ3op13B5armDZuElDoiY-Ug9ZJOuLM8-0YQMaY&_nc_zt=23&_nc_ht=scontent.fbkk2-7.fna&_nc_gid=OeY5ntct4NUSEkC4z7qJBg&_nc_ss=723a8&oh=00_AQVO83n4nSdGDt6_G_j7eU1YeaV0K_guMl8am50LTIy9kQ&oe=6B24C24B"
  },
  {
    studentName: "40.โฟร์วิล (ธนิสร พรหมชนะ)",
    dormName: "The P.P. One (แยก 5)",
    room: "The pp one ชั้น 1 ห้อง 103",
    lat: 13.725726758195034,  
    lng: 100.76752759456069,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLf0mfSlwRPZreTZ5tAruqW5o6zNjtPfvuVFLUZfkzer3TyScETEQyXiCem9RbH-7Cg13exILXQ0d26IR2ZYKgWlgHLKRoedYZOY-2HucIQIk-OhdceBArJOrWqfsYak3VLe5vgznw=w426-h240-k-no"
  },
  {
    studentName: "41.ข้าวปั้น (เสฏฐวุฒิ สุตาวงษ์)",
    dormName: "ดีน่าเพลส",
    room: "ดีน่าเพลส /01/D109",
    lat: 13.726413798761374,  
    lng: 100.76487820990202,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=SGJy8SqTGrYUyRYOrM__lA&cb_client=search.gws-prod.grass&w=408&h=240&yaw=271.61072&pitch=0&thumbfov=100"
  },
  {
    studentName: "42.วิน (วรินทร เจียรพาณิชย์พงศ์)",
    dormName: "หอใหม่ ฉลองกรุง 1 แยก 6",
    room: "หอใหม่ ฉลองกรุง1 แยก6 210 ถามน้องให้ชัดเจน",
    lat: 13.727016361688676, 
    lng: 100.76516671672132, 
    img: " "
  },
  {
    studentName: "43.นิค (ธีรภัทร รัตนเรืองศักดิ์)",
    dormName: "หอ เจเจ 1",
    room: "หอเจเจ1/02/202",
    lat: 13.726447341656312,  
    lng: 100.77059788761701,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLcuIwkZdVvR7j-GFKkEEEJtNnC-Fc6uFKp26mF7H9el_8o36zdgP_sNv8qdQ-1izwSk20mPlOyVkI1JLSaF4zWin1xObpBYB92g4Z-7xM_bQXZp9xcwPDmzY-myn7T0v3Q7ZmGd=w408-h306-k-no"
  },
  {
    studentName: "44.พีช (ณัฏฐ์นรี นาเมืองรักษ์)",
    dormName: "หอหญิงณหทัย",
    room: "หอพักหญิงณหทัย/ชั้น2/ห้อง26",
    lat: 13.727438302660854, 
    lng: 100.77038092873295,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=2w9LxR14FG9V_hSomhvayg&cb_client=search.gws-prod.grass&w=408&h=240&yaw=79.43326&pitch=0&thumbfov=100"
  },
  {
    studentName: "45.โอโซน (ณัฏฐกิตติ์ นันตากาศ)",
    dormName: "SSY Place",
    room: "ห้อง 505 หอพัก SSYPLACE",
    lat: 13.725075091342873,  
    lng: 100.77060003689014,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLenfW6-y51MW62eZDjagTES80R4mqlEF5KaBosUhw0d9Kil_Us2CkvyZ9OOzGOJTtWzsXtAVKZpusX0W-E9DdKBrhKpoM96Vhw2VFtPAD92ExPJGlBEwrSvzHG503AUuQe-SvTgeg=w408-h306-k-no"
  },
  {
    studentName: "46.น้ำผึ้ง (ธัญชนก มีวรรณ)",
    dormName: "ขวัญพยงค์",
    room: "ขวัญพยงค์/ชั้น3/C03 หออยู่ท้ายซอย เข้ารั้วไปหอท้ายสุด ชั้น3 ห้อง C03 มีเมทร่วมกัน เบอร์47",
    lat: 13.725951254745604,  
    lng: 100.77078851250961,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1c6U_PaISS_5Eejpt4Zviqnzo6J0FS8xzX5E2ux_GHDfr7tHfujYKmZs&s=10"
  },
  {
    studentName: "47.มินนี่ (ธรณ์ธันย์ จันทวงค์)",
    dormName: "ขวัญพยงค์",
    room: "ขวัญพยงค์/03/C03 หออยู่ท้ายซอย เข้ารั้วไปหอท้ายสุด ชั้น3 ห้อง C03 มีเมทร่วมกัน เบอร์46",
    lat: 13.725951254745604,  
    lng: 100.77078851250961,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1c6U_PaISS_5Eejpt4Zviqnzo6J0FS8xzX5E2ux_GHDfr7tHfujYKmZs&s=10"
  },
  {
    studentName: "48.ณะ (นายณัฏฐชัย สมณะ)",
    dormName: "ชัยพร 1",
    room: "หอพักชัยพร1/06/A604",
    lat: 13.725199023869372, 
    lng: 100.77060506735413,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=5cjcsez35trKYGqecM6H7w&cb_client=search.gws-prod.grass&w=408&h=240&yaw=86.61114&pitch=0&thumbfov=100"
  },
  {
    studentName: "49.แทค (ปวริศ กังเสถียร)",
    dormName: "ศรัญญา",
    room: "หอศรัญญา/03/104",
    lat: 13.725749829887308, 
    lng: 100.77052237870619,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=pyR4QRcB3FHyunuWe22bCw&cb_client=search.gws-prod.grass&w=408&h=240&yaw=248.38057&pitch=0&thumbfov=100"
  },
  
  {
    studentName: "50.ตัวใหญ่ (ชยพล ชุ่ยหิรัญ)",
    dormName: "กมลสิทธิ",
    room: "กมลสิทธิ ชั้น 5 ห้อง 2507",
    lat: 13.72540573602218, 
    lng: 100.77020802519979,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLeovIZnL4oCqmWVjJNL-kaKjMaVbNFCTKX9orN4ZoSGU6mL2WSCc-wP449qn9qKIZ9_uyu35h91ua_6SIO0_HbaMrtuKI-bam1bT2AjnugfIgaAUEGRGdcpXeuCFahQwaEz_ciz=w408-h906-k-no"
  },
  {
    studentName: "51.แก้ม (ภัทรานิษฐ์ ครุฑกะ)",
    dormName: "ศิริวัฒน์",
    room: "หอศิริวัฒน์ ชั้น5 ห้อง504",
    lat: 13.726099168082232, 
    lng: 100.77038632520005,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=noWvh8TntUc2VnLvIOiEgQ&cb_client=search.gws-prod.grass&w=408&h=240&yaw=120.31386&pitch=0&thumbfov=100"
  },
  {
    studentName: "52.ปิ่นหยก (ภคพร หวายนำ)",
    dormName: "ศิริวัฒน์",
    room: "หอศิริวัฒน์/05/509",
    lat: 13.726099168082232, 
    lng: 100.77038632520005,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=noWvh8TntUc2VnLvIOiEgQ&cb_client=search.gws-prod.grass&w=408&h=240&yaw=120.31386&pitch=0&thumbfov=100"
  },
  {
    studentName: "53.พล (ภัทรพล สุขโพ)",
    dormName: "กัลยรัตน์",
    room: "หอกัลยรัตน์ ชั้น 1 ห้อง 106",
    lat: 13.725040747713921, 
    lng: 100.76981360000053,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLeZpRov_D9Ptdpkan8E7gGqaBIt3TT7im5O7bavTZh-JxsBbE18GDgAC0Et32DplE85tBq8w7mCbgRE9E4Z_91u1j_4mhZ3EMXxRxBoDhNAZVSyl8u3tUhz0-rSvMgCyV7C13Ka7Q=w408-h725-k-no"
  },
  {
    studentName: "54.โปเต้ (อรรถพันธ์ บูรณะหิรัญวงษ์)",
    dormName: "ถาวรพฤกษ์",
    room: "หอพักถาวรพฤกษ์ เก3 ห้อง417 ชั้น4",
    lat: 13.724432088659748, 
    lng: 100.76992771789007,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=dViW3h8wP8GvtVys5jTwGw&cb_client=search.gws-prod.grass&w=408&h=240&yaw=170.96301&pitch=0&thumbfov=100"
  },
  {
    studentName: "55.ล็อตโต้ (อินทัช อุดมสกุลเลิศ)",
    dormName: "ถาวรพฤกษ์",
    room: "หอถาวรพฤกษ์ ถามห้องน้องให้ดี",
    lat: 13.724432088659748, 
    lng: 100.76992771789007,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=dViW3h8wP8GvtVys5jTwGw&cb_client=search.gws-prod.grass&w=408&h=240&yaw=170.96301&pitch=0&thumbfov=100"
  },
  {
    studentName: "56.เขต (เขตตะวัน ประเสริฐแท่น)",
    dormName: "หอ FBT",
    room: "หอ fbt ตึก4 ชั้น6 ห้อง4619",
    lat: 13.723938082404429, 
    lng: 100.780399950344,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLfJjtgMaQjWG0HDCKuEJgVu05tyWqvTMdr3o6VDtF0jAwoYnFVpyeKHJ5BjkePCkNcqnpZFORvIGTcgu4ZGtdOsRFJ0As-C3gmgUUVF05WnL2u-dcxxGjiYY_pO4B_zw9_BH6eZ=w408-h544-k-no"
  },
  {
    studentName: "57.ไอติม (สิทธิโชค เหมือนจุเรศ)",
    dormName: "หอริมน้ำ ถามตำแหน่งน้องให้ดี",
    room: "หอริมน้ำ(ตรงFBT)/01/114",
    lat: 13.723500472980156,  
    lng: 100.78109457876485,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLfJjtgMaQjWG0HDCKuEJgVu05tyWqvTMdr3o6VDtF0jAwoYnFVpyeKHJ5BjkePCkNcqnpZFORvIGTcgu4ZGtdOsRFJ0As-C3gmgUUVF05WnL2u-dcxxGjiYY_pO4B_zw9_BH6eZ=w408-h544-k-no"
  },
  {
    studentName: "58.นิออ (นิอรณี นิโอะ)",
    dormName: "หออาทิตย์",
    room: "หออาทิตย์/04/411",
    lat: 13.723888599324619,  
    lng: 100.78066239451958,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=1IgSOSKWfc4ZshguwJK_sQ&cb_client=search.gws-prod.grass&w=408&h=240&yaw=358.08978&pitch=0&thumbfov=100"
  },
  {
    studentName: "59.ไตเติ้ล (ณัฐภาส หม่อนแก้ว)",
    dormName: "Bed Jinda",
    room: "Bed Jinda/03/2306",
    lat: 13.719781968574226, 
    lng: 100.78420490981301,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLf_sZAjmoz76WdrBhNPpU_-BCjYW4ceLhKSClEaDXiyI9LjKtCNE-0bG42QShScxZXJeefmCQ9fOZJ1tXSv_pfD-g-fVcQ45J-29ENJq5CC3WyWc-0BqEaZT-TwzASfM-nUr5Vg=w408-h272-k-no"
  },
  {
    studentName: "60.ภีม (พีรดนย์ จันทกูล)",
    dormName: "Room 52",
    room: "Room52/04/F410",
    lat: 13.719820296494678, 
    lng: 100.78377631434138, 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWkuQcqynGl0yMMgJwifHLalQqC24W_Z51d8TH29oL4g&s"
  },
  {
    studentName: "61.ทาม (ประชา ธรรมภัารกุล)",
    dormName: "บ้านปุญญธรรม",
    room: "หอปุญธรรม/01/107",
    lat: 13.720493990820149, 
    lng: 100.78400921170486,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLd1B4b_7QhZiUITzi84zfozwm8ISROgF8tY0RMbLWgVamLDbH9Vj5Otl0B3gUyzV2zLdIZKWmr-1wZqaXeuksG4M0QYMb2Y3r58j2dIcBDpy2EJ2LZKzAAp8x5AcDG0MnDMg2YNxA=w408-h531-k-no"
  },
  {
    studentName: "62.โอห์ม (สุกฤษฏิ์ แก้วกิ่ง)",
    dormName: "วิไล อพาร์ทเมนท์",
    room: "วิไล อพาร์ทเมนท์ ชั้น2 201",
    lat: 13.720836368012616,  
    lng: 100.78269550985897,
    img: "https://lh3.googleusercontent.com/grass-cs/AL4_8WhUiiAKF86-RRoMjAHx4xyfDHDiY4XLGobwKO11-Qsl4UDDFSt8qjJfx1gJv_BfMF3djAptGgTOnlKmEgewrDOSxMy02YS97QgFzmacArl2sIxLFvIWd2efi4-n6ImRhPf6mxTDkKy0lb0=w408-h725-k-no"
  },
  {
    studentName: "63.มิวสิค (ชัชวาล จันทร์ชาลี)",
    dormName: "สบายเพลส",
    room: "สบายเพลส / 03 / 305",
    lat: 13.717431156122673,  
    lng: 100.78382961992429,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=e5y1JToqZx8yMmZx96sqjg&cb_client=search.gws-prod.grass&w=408&h=240&yaw=106.729126&pitch=2.6757646&thumbfov=100"
  },
  {
    studentName: "64.มาวิน (ชนเมศร์ ไชยฉิม)",
    dormName: "หอชายราชพฤกษ์",
    room: "หอชายราชพฤกษ์ ชั้น 2 ห้อง 203",
    lat: 13.721795552403634,  
    lng: 100.78482445403478,
    img: "https://lh3.googleusercontent.com/grass-cs/AL4_8Wi7grrlli7F1kRIQM25DdN9jqNMvmjXwmcLhsm0dL-F0bD1P0UWgPhN0-eSIcUBumrtkouzPtYlS56Ji7CVuWc2MZCAwk8qGFgMOZ-R3-uqbqSbHqBJGarDEIli62wwOwf7ZOFo=w408-h544-k-no"
  },
  {
    studentName: "65.นุ่น (นิรมล อนุสิทธิ์)",
    dormName: "หอสตรีราชพฤกษ์",
    room: "หอสตรีราชพฤกษ์ ตึกA6",
    lat: 13.721187149137988,   
    lng: 100.78477992704546,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLeV-zqggDfULzVBRpXq3odWnWoTifMThMbbtnk6aagmlyE95PXBQgVLTLI8SXuVltK74h7hihN2J9i3kB5n6DwPGYg6ntNdDxY1p8Tskegp9ve439TkBKbnUlJRCkcbKV9gmZ4a=w408-h306-k-no"
  },
  {
    studentName: "66.สอง (พรพัสนันท์ ประชุมพันธุ์)",
    dormName: "หอใน",
    room: "หอใน",
    lat: 13.720114727195767,  
    lng: 100.73649011481987,
    img: " "
  },
  {
    studentName: "67.โปโล (ปุณปวีร์ ศรีนาคา)",
    dormName: "Atmoz Season (คอนโด)",
    room: "Atmoz season ladkrabang ตึกA ชั้น3 ห้อง39",
    lat: 13.76252567804288,   
    lng: 100.80245562520061,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLdpeAknEL-bqVm-V5v8IdquRi9YK8n9w3Jo06V37A96HfyKaJSbQTcWnm5DiVxoUQVF2yOWyZxYS5lKkd0x4L-BPD7bvqtwRqqa0AaB8FXOcCRlJWU1J3jw2t4M016GA0-APT2Z=w408-h271-k-no"
  },
  {
    studentName: "68.กันต์ (คณิน จิตอารีย์)",
    dormName: "The Chill Residence",
    room: "the chill residence ชั้น5 ห้อง119",
    lat: 13.769096458091775,   
    lng: 100.80218708395405,
    img: "https://lh3.googleusercontent.com/grass-cs/AABkmLfTGhHmDinvjNrlMpPwRcRXLUjdm9NQFNe0Bj6rBZeazZYQDNwuDFxKRGd_jd7NgbJeeVmqvgbhbfgdfaByE7bAwxAu2ARJ3Jncebljd9VUv9ADF9TpfP-zmrEhcQRwsagrjt2y=w408-h543-k-no"
  },
  {
    studentName: "69.พอล (ภักดิ์ภูมิ เกียรติไพบูลย์)",
    dormName: "V Condo (คอนโด)",
    room: "Vcondo prime2 /03/67",
    lat: 13.75824213702695,   
    lng: 100.79488564599258,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlfuvu0qO1BG65hzONOLg4Fjwj6zehyqZz98kmvFpRQw&s=10"
  },
  {
    studentName: "70.บูม (ถนัดกิจ โสภณ)",
    dormName: "V Condo (คอนโด)",
    room: "Vcondo prime2 ห้อง123",
    lat: 13.75824213702695,   
    lng: 100.79488564599258,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlfuvu0qO1BG65hzONOLg4Fjwj6zehyqZz98kmvFpRQw&s=10"
  },
  {
    studentName: "71.คัง (ธราเทพ ตันธนวิกรัย)",
    dormName: "ครีมโฮม (ฉลองกรุง 2)",
    room: "ครีมโฮม/03/309",
    lat: 13.736160439582367, 
    lng: 100.79254543258249,
    img: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid=uTUnGYgqfDitQPo4f9U0tg&cb_client=search.gws-prod.grass&w=408&h=240&yaw=16.630554&pitch=0&thumbfov=100"
  },
  {
    studentName: "72.ปลื้ม (ธีรภัทร์ แสงประไพ)",
    dormName: "มามาแมนชั่น",
    room: "มามาแมนชั่น ชั้น3 ตึกA ห้อง 306",
    lat: 13.759223505905492, 
    lng: 100.79529856695383,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6oQKOtGN3zJ30bhr5sAyxhyzN5YhuIjWFh4P0yoPX3A&s=10"
  },
  {
    studentName: "73.เว็บไซต์ (สุรยุทธ  ณ มา)",
    dormName: "แจ้งหิรัญ",
    room: "หอแจ้งหิรัญ ชั้น1 ห้อง 103 ถามน้องว่าหอใหม่หรือหอเก่า",
    lat: 13.757768865137997,   
    lng: 100.79829556937588,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6uWgfLypRaOswqVuU1K1hD8XsvIttX18-GlMBPMuB7g&s=10"
  },
  {
    studentName: "74.ไผ่ (อานุภาพ อย่างเจริญ)",
    dormName: "แจ้งหิรัญ",
    room: "หอแจ้งหิรัญ 3 304 ถามน้องว่าหอใหม่หรือหอเก่า",
    lat: 13.757768865137997,   
    lng: 100.79829556937588,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6uWgfLypRaOswqVuU1K1hD8XsvIttX18-GlMBPMuB7g&s=10"
  },
  {
    studentName: "75.ตาต้าร์ (ธัชนันท์ ค้วนแอ่ม)",
    dormName: "H1 Condo (คอนโด)",
    room: "H1 condo ชั้น5 294/119",
    lat: 13.719555348592962, 
    lng: 100.72312242098512,
    img: "https://lh3.googleusercontent.com/grass-cs/AL4_8WgMdwsZochLw12tMGa_gW32dU60kbRjsG1U-4l4UMdIG3wVB4RFeY1aY9ci-mk0mqN_157vaa1LRO8Q6YNOxKyvPzyPkHp9GCRQwhV1ezuJ3JF6AP5CXzuCuf58LFzOg_IEoW-Q=w426-h240-k-no"
  },
  {
    studentName: "76.แอร์พอร์ต (จุฑาธิป สีไว)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "77.โฟ (หัฎฐกร สุกดำ)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "78.เนคต้า (อุ่นอิงฟ้า ศาลิคุปต)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "79.ปั้น (คุณานนต์ เกริกชวลิตกุล)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "80.บีม (ศิวัช เต็มสุขถวิล)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "81.เพชร (จิรโชติ กฤตภาสสกุล)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "82.โม (วรันธร สมจิตต์)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "83.อาเธอร์ (จักรกฤช จันทวะฤทธิ์)",
    dormName: "กลับบ้าน",
    room: "ไปถามข้อมูลดาต้า",
    lat: null, 
    lng: null,
    img: " "
  },
  
  {
    studentName: "84.บี (ณัฐภัทร บุตรสอน)",
    dormName: "ธัญญาลักษณ์",
    room: "ถามข้อมูลดาต้า ธัญญาลักษณ์/02/206",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "85.ไนซ์ (จิตติพัทธ์ สิงขร)",
    dormName: "นาคบำรุงศรี 7",
    room: "หอพักนาคบำรุงศรี7 ชั้น1 7110",
    lat: 13.726821689888286, 
    lng: 100.76984619779974,
    img: "https://lh3.googleusercontent.com/grass-cs/AL4_8Wg7XkUIc9KwQon2kh9zXYEisuYW2G8Vzq51N5vDXV6msRzJvj2X4KIzDFm7JLMhUDPmrmRzQEGpnWIoKZin8KS1qkGe00OZY_4roHPqIckJXom2IMkAlYQCKKlw5tZSnQ5WBI4sAQ=w426-h240-k-no"
  },
  {
    studentName: "86.ไออุ่น (ณิชมน รอดประเสริฐ)",
    dormName: "มายโฮมเพลส",
    room: "ถามข้อมูลดาต้า มายโฮมเพลส/04/406",
    lat: null, 
    lng: null,
    img: " "
  },
  {
    studentName: "87.ภูมิ (ณัฐวัฒน์ เครือแก้ว)",
    dormName: "หอกมล",
    room: "ถามข้อมูลดาต้า หอกมล/01/2108",
    lat: 13.724556578317724, 
    lng: 100.77027908792792,
    img: " "
  },
  
  {
    studentName: "88.บ๊วย (ศักย์ศรณ์ สุทธิพันธ์)",
    dormName: "หอกมล",
    room: "ถามข้อมูลดาต้า หอกมล/01/5016",
    lat: 13.724556578317724, 
    lng: 100.77027908792792,
    img: " "
  },
  {
    studentName: "89.ภูรินท์ (ภูรินท์ เอินยอด)",
    dormName: "หอกมลวิทย์",
    room: "ถามข้อมูลดาต้า หอกมลวิทย์ตึก 4 ชั้น 4 ห้อง 4413",
    lat: 13.724556578317724, 
    lng: 100.77027908792792,
    img: " "
  },
  {
    studentName: "90.ปลื้ม (สิทธิศักดิ์ ชาญชำนิ)",
    dormName: "แฮปปี้โฮม",
    room: "แฮปปี้โฮม/2/209",
    lat: null, 
    lng: null,
    img: " "
  },
 
  

 

]
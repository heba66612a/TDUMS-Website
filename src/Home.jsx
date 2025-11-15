import React, { useRef, useState } from 'react';
import Card from 'react-bootstrap/Card';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination , FreeMode } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Container, Row , Col } from 'react-bootstrap';
import { HashLink } from 'react-router-hash-link'
import StatsSection from './StatsSection';
import emailjs from '@emailjs/browser'

const Home = () => {
 const form = useRef();

   const sendEmail = (e) => {
    alert("message sent successfully")
    e.preventDefault();
    emailjs.sendForm('service_lmbhwon', 'template_bisobyd', form.current, 'fMGg_AfTm3izisHGw')
      .then((result) => {
        console.log(result.text);
      }, (error) => {
        console.log(error.text);
      });
    e.target.reset()
  };


  return (
    <>
    <section className="hom1"  style={{ width: "100%", overflow: "hidden" }}>
      <Swiper
        slidesPerView={1}            
        spaceBetween={0}
        loop={true}              
        autoplay={{
          delay: 2500,             
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}   
        modules={[Autoplay, Pagination]}  
        className="mySwiper"
      >
        <SwiperSlide className='swip1'>
          <img src="\images\img1.png" alt="photo1" className="slide-image" />


           <div className="overlay"></div>
          <div  className='slide-tex'>
          <span className='span1'>برنامج ادارة الجامعات والمعاهد الخاصة</span>
           <h2>معتمدة من الجامعات </h2>
           <h2>الحكومية والخاصة</h2>

          </div>
        </SwiperSlide>

        <SwiperSlide>
          <img src="\images\img2.png" alt="photo2" className="slide-image2" />

           <div className="overlay"></div>
            
            <div className='slide-tex'>
           <span className='span1'>برنامج ادارة الجامعات والمعاهد الخاصة</span>
          <h2>نظام الفصل الدراسى </h2>
             <h2>نظام الساعات المعتمدة</h2>
           
           </div>
        </SwiperSlide>
      </Swiper>
    </section>

       {/*home2*/}  
    <section className='home2'   id="pag1">             
    <Container>
     <Row>
    <Col
  md={7}
  sm={12}
  className="program-description"
  data-wow-duration="2s"
  data-wow-delay="0.1s"
>
  <h1 className="program-title">المواصفات الاساسية للبرنامج</h1>

  <p className="program-text">
    برنامج إدارة الجامعات TD-UMS معتمد من جامعة القاهرة والجامعات الخاصة، وتم تصميم نظام
    TD-UMS لإدارة الكليات والمعاهد العليا ويشتمل على كافة الأنشطة والخدمات التي يحتاجها
    كل كلية أو معهد. ويُعتبر نظام TD-UMS نظامًا متكاملًا يربط بين أقسام العمل في الكليات
    والمعاهد الخاصة، ويتميز برنامج إدارة الجامعات والمعاهد الخاصة والمعاهد العليا بتوفير عدد لا
    حصر له من التقارير التي تُسهل إدارة شؤون الطلاب، والنواحي المالية، وأعمال الامتحانات والكنترول،
    وطباعة وإعلان النتائج والتصحيح عن طريق البابل شيت وعن طريق الباركود لكل كراسة إجابة.
  </p>
  <h1 className="program-title2">برنامج ادارة الجامعات والمعاهد العليا tdums يحتوى على قسم خاص ب شؤن الطلاب - الحسابات - الكنترول - أعمال الامتحانات - الشؤن القانونية - لكتب - الادارة المالية والعديد م الاقسام الاخرى</h1>

<p className="program-text">
   ويعمل البرامج على نظام الساعات المعتمدة و بنظام الفصول الدراسية
  </p>

 <ul className="list1">
    <li>برنامج ادارة المعاهد الخاصة</li>
    <li>برنامج ادارة المعاهد العليا</li>
    <li>برنامج ادارة معاهد</li>
    <li>برنامج ادارة شئون طلاب وكنترول</li>
  </ul>  

    <img src="\images\img3.png" alt="photo2" className="image3" />

</Col>


    <Col    md={7}
  sm={12}
  className="program2"
  data-wow-duration="2s"
  data-wow-delay="0.1s">
    <img src="\images\img4.png" alt="photo2" className="image4" />
    <h2  className="col2h"> TDUMS-نبذه عن برنامج ادارة الجامعات </h2>
    <p className="program-text3">
    برنامج ادارة الجامعات والمعاهد العليا والمعاهد الخاصة TDUMS هو عبارة عن نظام متكامل لادارة المؤسسات التعليمية للتعليم الجامعى فهو يوفر الكثير من الوقت والمشقة فى ادارة النواحى الادارية والمالية فى اى كلية او معهد تعليمى
ويوجد نسختين من البرنامج نسخة خاصة بنظام الساعات المعتمدة ونسخة خاصة بنظام الفصول الدراسية
  </p>

  <ul className="list2">
    <li>نظام ادارة الجامعات والمعاهد الخاصة - الساعات المعتمدة</li>
    <li>نظام ادارة الجامعات والمعاهد الخاص- نظام الفصول الدراسية</li>
    <li>نظام ادارة المعاهد الخاصة</li>
    <li>نظام الساعات المعتمدة</li>
    <li>برنامج ادارة المعاهد الخاصة</li>
    <li>برنامج ادارة المعاهد العليا</li>
    <li>رنامج ادارة معاهد</li>
    <li>برنامج ادارة شئون طلاب وكنترول</li>
    <li>برنامج ادارة شئون أعمال امتحانات وكنترول</li>
  </ul> 

   <HashLink smooth to="/#pag5">
      <button className="home-btn">اطلب نسختك التجريبية</button>
    </HashLink>

    </Col>
     </Row>
     </Container>
    </section>

    <section   id='pag2'>
        <StatsSection/>
        </section>

      <section className="card-section"   id='pag3'>
  <Container>

    
        <h1 className='card-sectionh1' >أقسام البرنامج</h1>
    
    <Row className="g-0">
      <Col md={4} sm={12}>
        <Card    className="custom-card"  >
          <Card.Body className="card1">
            <Card.Title className="CardTitle">الحسابات</Card.Title>
            <Card.Text className="CardText">
            يتم تسجيل سداد الطلاب للمصروفات الدراسية سواء دفعة واحدة أو على دفعات حسب ما هو محدد من قبل الادارة او حسب عدد الساعات المسجلة للطالب فى نظام الساعات المعتمدة وكذلك لا يتم تسجيل مصروفات للطلاب دون سدادا المستحقات السابقة على الطالب وايضا يتم اضافة اى بنود للايرادات بخلاف المصروفات الدراسية
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4} sm={12}>
        <Card  className="custom-card"    >
          <Card.Body className="card1">
            <Card.Title className="CardTitle">شئون الطلاب</Card.Title>
            <Card.Text className="CardText">
           يتم تسجيل كافى بيانات الطلاب وتوزيعهم على الفرق والتحصصات المختلفة وتسجيل المواد الدراسية لكل طالبة فى حالة نظام الساعات المعتمدة وكذلك طباعة الكارنيهات الخاصة بالطلبة ومن ثم تحميل صور الطلبة واضافة موافقات الوزارة المحتلفة وايضا تسجيل الاعتذار عن الامتحانات لكل طالب.
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4} sm={12}>
        <Card     className="custom-card"  >
          <Card.Body className="card1">
            <Card.Title className="CardTitle">أساسيات النظام</Card.Title>
            <Card.Text className="CardText">
          يتيح البرنامج التحكم الكامل فى اساسيات النظام من الشعب والتخصصات والمصروفات الدراسية وكذلك اضافة السنوات الدراسية والمواد الدراسية و المحافظات و الجنسيات وموافقات الوزارة و الموقف التجنيدى والساعات المخصصة لكل مادة فى نظام الساعات المعتمدة
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>

    {/* الصف الثاني */}
    <Row className="g-0">
      <Col md={4} sm={12}>
        <Card            className="custom-card" >
          <Card.Body className="card1">
            <Card.Title className="CardTitle">التقارير</Card.Title>
            <Card.Text className="CardText">
              أهم ما يميز برنامج TDUMS كمية التقارير التفصيلية التى تعد أهم مخرجات النظام فهناك تقارير شئون طلاب وتقارير للكنترول وتقارير مالية وتقارير مدير النظام
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4} sm={12}>
        <Card        className="custom-card"   >
          <Card.Body className="card1">
            <Card.Title className="CardTitle">اعمال الكنترول</Card.Title>
            <Card.Text className="CardText">
            تشمل اعمال الكنترول على رصد درجات الطلاب عن طريق باركود خاص بكل كراسة اجابة أو رفع درجات الطلاب من ملف اكسل اذا كان الامتحان بابل شيت
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4} sm={12}>
        <Card         className="custom-card"   >
          <Card.Body className="card1">
            <Card.Title className="CardTitle">اعمال الامتحانات</Card.Title>
            <Card.Text className="CardText">
                 هذه المرحلة تحتوى على انشاء ارقام الجلوس وتوزيع الطلاب على اللجان وانشائ القاعات التى سيتم فيها الامتحانات
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </Container>
</section>


<section
  className="section5"
  style={{
    backgroundImage: "url('/images/img6.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  
  }}
>
  <h1>لمزيد من المعلومات اطلب مقابلة أو اتصال</h1>
  <HashLink smooth to="/#pag5">
    <button className="home-btn">اطلب مقابلة / اتصال</button>
  </HashLink>
</section>






<section   className='section6'      id='pag4'>
<h1   className='section6h1'>صور من البرنامج</h1>
 <Swiper
        slidesPerView={3}
        spaceBetween={6}
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        modules={[FreeMode, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
           <img src="\images\img7.png" alt="photo2" />
        </SwiperSlide>
        <SwiperSlide> <img src="\images\img7.png" alt="photo2" /></SwiperSlide>
        <SwiperSlide> <img src="\images\img8.png" alt="photo2" /></SwiperSlide>
        <SwiperSlide> <img src="\images\img9.png" alt="photo2" /></SwiperSlide>
        <SwiperSlide> <img src="\images\img10.png" alt="photo2" /></SwiperSlide>
        <SwiperSlide> <img src="\images\img11.png" alt="photo2" /></SwiperSlide>
        <SwiperSlide> <img src="\images\img12.png" alt="photo2" /></SwiperSlide>
        <SwiperSlide> <img src="\images\img13.png" alt="photo2" /></SwiperSlide>
        <SwiperSlide> <img src="\images\img14.png" alt="photo2" /></SwiperSlide>
         <SwiperSlide> <img src="\images\img15.png" alt="photo2" /></SwiperSlide>
           <SwiperSlide> <img src="\images\img16.png" alt="photo2" /></SwiperSlide>
             <SwiperSlide> <img src="\images\img17.png" alt="photo2" /></SwiperSlide>
                </Swiper>

</section>



  <section className="section7" id="pag5">
        <Container>
          <h3 className="wow fadeIn" data-wow-duration="2s" data-wow-delay="0.1s">تواصل معنا</h3>
          <Row className="align-items-center">
            <Col md={6} sm={12} className="wow slideInLeft" data-wow-duration="2s" data-wow-delay="0.1s">
              <div>
                <p><span>Email:</span> info@gmail.com</p>
                <p><span>Phone:</span> 0201065600026</p>
                <p><span>Address:</span> قطعة 7989 شارع 9 المقطم</p>
              </div>
            </Col>
            <Col md={6} sm={12} className="wow bounceInRight" data-wow-duration="2s" data-wow-delay="0.3s">
              <div>
                <form ref={form} onSubmit={sendEmail}>
                  <div className="d-flex">
                    <input type="text" name="name" placeholder="Name" />
                    <input type="text" name="company" placeholder="Company" />
                  </div>
                  <div className="d-flex">
                    <input type="text" name="email" placeholder="Email" />
                    <input type="text" name="phone" placeholder="Phone" />
                  </div>
                  <textarea name="message" placeholder="Message"></textarea>
                  <button type="submit">Send Message</button>
                </form>
              </div>
            </Col>

          </Row>
        </Container>
      </section>


      <footer/>
    
    </>

  );
};

export default Home;

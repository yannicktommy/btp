import CardComponents from "./Card/CardComponents.jsx"
import TabitemsCard from "./Card/TabitemsCard.jsx"

function Contact(){

    return<>
    <main id="main">


<div className="breadcrumbs d-flex align-items-center" style={{backgroundImage: 'url(src/assets/img/breadcrumbs-bg.jpg)'}}>
  <div className="container position-relative d-flex flex-column align-items-center" data-aos="fade">

    <h2>Contact</h2>
    <ol>
      <li><a href="index.html">Home</a></li>
      <li>Contact</li>
    </ol>

  </div>
</div>
<section id="contact" className="contact">
  <div className="container" data-aos="fade-up" data-aos-delay="100">
 
    <div className="row gy-4">
    {
       TabitemsCard.map((items,index)=><CardComponents key={index} items={items}/>)
    }
    </div>

    <div className="row gy-4 mt-1">

      <div className="col-lg-6 ">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12097.433213460943!2d-74.0062269!3d40.7101282!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb89d1fe6bc499443!2sDowntown+Conference+Center!5e0!3m2!1smk!2sbg!4v1539943755621"
          frameBorder="0" style={{border:'0', width: '100%', height: '384px'}} allowfullscreen></iframe>
      </div>

      <div className="col-lg-6">
        <form action="forms/contact.php" method="post" role="form" className="php-email-form">
          <div className="row gy-4">
            <div className="col-lg-6 form-group">
              <input type="text" name="name" className="form-control" id="name" placeholder="Your Name" required />
            </div>
            <div className="col-lg-6 form-group">
              <input type="email" className="form-control" name="email" id="email" placeholder="Your Email" required/>
            </div>
          </div>
          <div className="form-group">
            <input type="text" className="form-control" name="subject" id="subject" placeholder="Subject" required />
          </div>
          <div className="form-group">
            <textarea className="form-control" name="message" rows="5" placeholder="Message" required></textarea>
          </div>
          <div className="my-3">
            <div className="loading">Loading</div>
            <div className="error-message"></div>
            <div className="sent-message">Your message has been sent. Thank you!</div>
          </div>
          <div className="text-center"><button type="submit">Send Message</button></div>
        </form>
      </div>

    </div>

  </div>
</section>

</main>
    
    </>
}

export default Contact
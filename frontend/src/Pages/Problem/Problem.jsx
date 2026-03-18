

export default function Problem(){





    return<>
<section></section>
<div className="container">

       <div className="row">
      <div className="col-md-12">
        <h3 className="column-title">We love to hear</h3>
    
        <form id="contact-form" action="#" method="post" role="form">
          <div className="error-container"></div>
          <div className="row">
            <div className="col-md-4">
              <div className="form-group">
                <label>Name</label>
                <input className="form-control form-control-name" name="name" id="name" placeholder="" type="text" required/>
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label>Email</label>
                <input className="form-control form-control-email" name="email" id="email" placeholder="" type="email"
                  required/>
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label>Subject</label>
                <input className="form-control form-control-subject" name="subject" id="subject" placeholder="" required/>
              </div>
            </div>
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea className="form-control form-control-message" name="message" id="message" placeholder="" rows="10"
              required></textarea>
          </div>
          <div className="text-right"><br/>
            <button className="btn btn-primary solid blank" type="submit">Send Message</button>
          </div>
        </form>
      </div>

    </div>
    </div>
    <section></section>
    
    </>
}
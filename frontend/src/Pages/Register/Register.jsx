import DefaultBody from "../../Component/DefaultBody.jsx";
import { useDispatch, useSelector } from "react-redux";
import {registerThunk} from "../../store/thunk/userThunk.js";
import api from "../../api/api.js";
export default function Register(){
  const dispatch = useDispatch()
  const { currentUser } = useSelector(state => state.userStore)
  const register =  async (event) => {
    event.preventDefault()
    const user = {
      firstname: " ",
      lastname: " ",
      phone: " ",
      gender: " ",
      email: " ",
      password: " ",
      confirmPassword:' '
    }  
    const userKeys = Object.keys(user)
    const formData = new FormData(event.target)
    userKeys.forEach(key=>{
      user[key] = formData.get(key)
    })


    // 1. Récupérer le fichier photo (s'il y en a un)
    const photo = formData.get("photo")

    if (photo && photo.size > 0) {
      const uploadData = new FormData()
      uploadData.append("file", photo)

      try {
        const response = await api.post("/files/add", uploadData)
        const profileId = response.data.id
        user.profile = profileId // Associe le fichier à l'utilisateur
      } catch (error) {
        console.error("Erreur lors de l'upload de la photo :", error)
      }
    }
await dispatch(registerThunk({user}))
    console.log(user)
  }
    return <>
      <DefaultBody>
        <section>


        </section>
        <div className="main-content">


          <div className="container mt--8 pb-5">

            <div className="row justify-content-center">
              <div className="col-lg-6 col-md-8">
                <div className="card bg-secondary border-0">
                  <div className="card-header bg-transparent pb-5">
                    <div className="text-muted text-center mt-2 mb-4"><h1>Formulaire D&#39;inscription</h1></div>
                    <div className="text-center">
                      <a href="#" className="btn btn-neutral btn-icon mr-4">
                        <span className="btn-inner--icon"><img
                            src="src/assets/Argon/img/icons/common/github.svg"/></span>
                        <span className="btn-inner--text">Github</span>
                      </a>
                      <a href="#" className="btn btn-neutral btn-icon">
                        <span className="btn-inner--icon"><img
                            src="src/assets/Argon/img/icons/common/google.svg"/></span>
                        <span className="btn-inner--text">Google</span>
                      </a>
                    </div>
                  </div>
                  <div className="card-body px-lg-5 py-lg-5">
                    <div className="text-center text-muted mb-4">
                      <h3>Remplisez le Formualire et creez votre compte {currentUser?.id}</h3>
                    </div>
                    <form onSubmit={register}>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative mb-3">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-hat-3"></i></span>
                          </div>
                          <input className="form-control" placeholder="Firstname" name="firstname" type="text"/>
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative mb-3">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-hat-3"></i></span>
                          </div>
                          <input className="form-control" placeholder="Lastname" name="lastname" type="text"/>
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative mb-3">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-hat-3"></i></span>
                          </div>
                          <input className="form-control" placeholder="Phone" name="phone" type="text"/>
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative mb-3">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-hat-3"></i></span>
                          </div>
                          <select id="inputState" className="form-select" name="gender">
                            <option value=" ">Selectionner..</option>
                            <option value="M">Masculin</option>
                            <option value="F">Feminin</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative mb-3">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-email-83"></i></span>
                          </div>
                          <input className="form-control" placeholder="Email" type="email" name="email"/>
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-lock-circle-open"></i></span>
                          </div>
                          <input className="form-control" placeholder="Password" type="password" name="password"/>
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-lock-circle-open"></i></span>
                          </div>
                          <input className="form-control" placeholder="ConfirmPassword" type="password"
                                 name="confirmPassword"/>
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="input-group input-group-merge input-group-alternative">
                          <div className="input-group-prepend">
                            <span className="input-group-text"><i className="ni ni-lock-circle-open"></i></span>
                          </div>
                          <input type="file" name="photo" accept="image/*" />
                        </div>
                      </div>


                      <div className="text-center">
                        <button type="submit" className="btn btn-primary mt-4">Create account</button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <footer className="py-5" id="footer-main">
        </footer>
      </DefaultBody>
    </>
}
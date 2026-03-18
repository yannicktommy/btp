import { createBrowserRouter,RouterProvider } from "react-router-dom"
import "./assets/vendor/bootstrap/css/bootstrap-reboot.min.css"
import "./assets/vendor/bootstrap/css/bootstrap-reboot.rtl.css"
import "./assets/vendor/bootstrap/css/bootstrap-reboot.rtl.min.css"
import "./assets/vendor/bootstrap/css/bootstrap-utilities.css"
import "./assets/vendor/bootstrap/css/bootstrap-utilities.min.css"
import "./assets/vendor/bootstrap/css/bootstrap-utilities.rtl.css"
import "./assets/vendor/bootstrap/css/bootstrap-utilities.rtl.min.css"
import "./assets/vendor/bootstrap/css/bootstrap.css"
import "./assets/vendor/bootstrap-icons/bootstrap-icons.css"
import "./assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff"
import "./assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff2"
import "./assets/vendor/fontawesome-free/webfonts/fa-brands-400.ttf"
import "./assets/vendor/fontawesome-free/webfonts/fa-brands-400.woff2"
import "./assets/vendor/fontawesome-free/webfonts/fa-regular-400.ttf"
import "./assets/vendor/fontawesome-free/webfonts/fa-regular-400.woff2"
import "./assets/vendor/fontawesome-free/webfonts/fa-solid-900.ttf"
import "./assets/vendor/fontawesome-free/webfonts/fa-solid-900.woff2"
import "./assets/vendor/fontawesome-free/webfonts/fa-v4compatibility.ttf"
import "./assets/vendor/fontawesome-free/webfonts/fa-v4compatibility.woff2"
import "./assets/vendor/fontawesome-free/css/all.css"
import "./assets/vendor/fontawesome-free/css/all.min.css"
import "./assets/vendor/fontawesome-free/css/brands.css"
import "./assets/vendor/fontawesome-free/css/brands.min.css"
import "./assets/vendor/fontawesome-free/css/fontawesome.css"
import "./assets/vendor/fontawesome-free/css/fontawesome.min.css"
import "./assets/vendor/fontawesome-free/css/regular.css"
import "./assets/vendor/fontawesome-free/css/regular.min.css"
import "./assets/vendor/fontawesome-free/css/solid.css"
import "./assets/vendor/fontawesome-free/css/solid.min.css"
import "./assets/vendor/fontawesome-free/css/svg-with-js.css"
import "./assets/vendor/fontawesome-free/css/svg-with-js.min.css"
import "./assets/vendor/fontawesome-free/css/v4-font-face.css"
import "./assets/vendor/fontawesome-free/css/v4-font-face.min.css"
import "./assets/vendor/fontawesome-free/css/v4-shims.css"
import "./assets/vendor/fontawesome-free/css/v4-shims.min.css"
import "./assets/vendor/fontawesome-free/css/v5-font-face.css"
import "./assets/vendor/fontawesome-free/css/v5-font-face.min.css"
/*import "./assets/vendor/glightbox/css/glightbox.css"
import "./assets/vendor/glightbox/css/glightbox.min.css"
import "./assets/vendor/glightbox/css/plyr.css"
import "./assets/vendor/glightbox/css/plyr.min.css"*/
import "./assets/Style/style.css"
import "./assets/css/main.css"

import "./assets/assetsbuilder_max/css/style.css"
import "./assets/assetsbuilder_max/css/animate.min.css"
import "./assets/assetsbuilder_max/css/bootstrap-grid.css"
import "./assets/assetsbuilder_max/css/bootstrap-grid.min.css"
import "./assets/assetsbuilder_max/css/bootstrap-reboot.css"
import "./assets/assetsbuilder_max/css/bootstrap-reboot.min.css"
import "./assets/assetsbuilder_max/css/bootstrap.css"
import "./assets/assetsbuilder_max/css/bootstrap.min.css"
import "./assets/assetsbuilder_max/css/font-awesome.min.css"
import "./assets/assetsbuilder_max/css/icomoon.css"
import "./assets/assetsbuilder_max/css/jquery-ui.css"
import "./assets/assetsbuilder_max/css/jquery.fancybox.min.css"
import "./assets/assetsbuilder_max/css/jquery.mCustomScrollbar.min.css"
import "./assets/assetsbuilder_max/css/meanmenu.css"
import "./assets/assetsbuilder_max/css/nice-select.css"
import "./assets/assetsbuilder_max/css/normalize.css"
import "./assets/assetsbuilder_max/css/owl.carousel.min.css"
import "./assets/assetsbuilder_max/css/responsive.css"
import "./assets/assetsbuilder_max/css/slick.css"


import "./assets/Apex/css/bootstrap.min.css"
import "./assets/Apex/css/style.css"


import "./assets/Argon/css/bootstrap/bootstrap-grid.css"
import "./assets/Argon/css/bootstrap/bootstrap-grid.min.css"
import "./assets/Argon/css/bootstrap/bootstrap-reboot.css"
import "./assets/Argon/css/bootstrap/bootstrap-reboot.min.css"
import "./assets/Argon/css/bootstrap/bootstrap.min.css"
import "./assets/Argon/css/argon.css"



import "./assets/zap-shop/css/custom.css"
import "./assets/zap-shop/css/fontawesome.css"
import "./assets/zap-shop/css/fontawesome.min.css"
import "./assets/zap-shop/css/slick-theme.css"
import "./assets/zap-shop/css/slick-theme.min.css"
import "./assets/zap-shop/css/slick.min.css"
import "./assets/zap-shop/css/templatemo.css"
import "./assets/zap-shop/css/templatemo.min.css"



import "./assets/DeskApp/styles/style.css"
import "./assets/DeskApp/styles/theme.css"
import "./assets/DeskApp/styles/media.css"

import "./assets/DeskApp/fonts/font-awesome/css/font-awesome.css"
import "./assets/DeskApp/fonts/font-awesome/css/font-awesome.min.css"
import routes from "./Routes/index.jsx";
import {useDispatch} from "react-redux";
import {useEffect} from "react";
import {initThunk} from "./store/thunk/userThunk.js";



function App() {
    const dispatch = useDispatch()
    useEffect(() => {
        const promises = [dispatch(initThunk())]
        Promise.all(promises).then(r => console.log(r))
    }, []);
    const router  = createBrowserRouter(routes)
  return  <>
      <RouterProvider router={router}/>
  </>
}

export default App

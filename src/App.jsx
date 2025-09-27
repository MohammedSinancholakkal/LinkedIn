
import './App.css'
import Header from './Components/Header'
import image1 from '../src/assets/sitting.png'

function App() {

  return (
    <>
   <Header/>
   
   {/* body section */}
<section className="container my-5">
  <div className="row align-items-center">
    
    {/* Left */}     


    <div className="col-md-6 mainbody">

        <h1 className="mb-3 welcomContent">Welcome to your <br />
        professional network
       </h1>

      
   <div className='btnmedia'>
   <button className="btn btn-primary mb-3 buttonGoogle">
        <img  className="imageGoogle" src="https://static.designboom.com/wp-content/uploads/2025/05/google-changes-G-logo-gradient-color-effect-designboom-04.jpg" alt="" />
         Continue with Google
         </button>
     
      
      <button id='btuttonHover2'  className="btn btn-outline-secondary buttonGoogle mb-3">
        <img className="imageGoogle" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYnlGduAFQv-ukCFC6hisFzVMlNML6ipA0GQ&s" alt="" />
         Continue with Microsoft</button>

      <button id='btuttonHover1' className="btn btn-outline-dark buttonGoogle">
        Sign in with email
      </button>
   </div>



     <div className='d-flex text-center ms-5'>
     <p className="mt-3 privacySettings">
     By clicking Continue to join or sign in, you agree to LinkedIn’s <br />
        <a href="#" className='links'> User Agreement</a>, 
        <a href="#" className='links'> Privacy Policy</a>, and 
        <a href="#" className='links'> Cookie Policy</a>.
      </p>
     </div>

      <p className="mt-5 ms-5 joinNow">
      New to LinkedIn? <a href="#" className='links'>Join now</a>
      </p>
    </div>




    {/* Rightimage */}
    <div className="col-md-6 text-center">
     <img className='imagesit ms-auto' src={image1} />
    </div>

  </div>


</section>

    </>
  )
}

export default App

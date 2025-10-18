import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  

  return (
    <>
   
    <header>
   <h1>Nexcent</h1>
   <nav>
    <a href="">Home</a>
    <a href="">Features</a>
    <a href="">Community</a>
    <a href="">Blog</a>
    <a href="">Pricing</a>
    <button className='btn1'>Register Now </button>
   </nav>
    </header>


    <div className='box'>
    <div className='car'>
      <h2>Lessons and insights <br /><nav>from 8 years</nav></h2>
      <p>Where to grow your business as a photographer: site or social media?</p>
      <button className='btn2'>Register</button>
    </div>
    <img className='img1' src="./1.png" alt="" />
    </div>
   

   <div className='box2'>
     <h3>Our Clients</h3>
     <p>We have been working with some Fortune 500+ clients</p>
   <div className='car2'>
    <img className='img2' src="./l.png" alt="" />
    <img  className='img2' src="./Logo (2).png" alt="" />
    <img  className='img2'src="./Logo (3).png" alt="" />
    <img  className='img2' src="./Logo (4).png" alt="" />
    <img  className='img2' src="./Logo (5).png" alt="" />
    <img  className='img2' src="./Logo (6).png" alt="" />
    <img  className='img2' src="./Logo (3).png" alt="" />
   </div>
   </div>

<h4>Manage your entire community <br /> in a single system</h4>


<div className="box4">
<div className="car5">
  <h5>Membership Organisations</h5>
  <p>Our membership management software provides full automation of membership renewals and payments</p>
</div>

<div className="car5">
  <h5>National Associations</h5>
  <p>Our membership management software provides full automation of membership renewals and payments</p>
</div>

<div className="car5">
  <h5>Clubs And Groups</h5>
  <p>Our membership management software provides full automation of membership renewals and payments</p>
</div>



</div>

<footer>
  <img className='c' src="./122.png" alt="" />
  <div className="lol">
    <h6>The unseen of spending three years at Pixelgrade</h6>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
    <button className='btn2'>Learn More</button>
  </div>
</footer>

    </>
  )
}

export default App

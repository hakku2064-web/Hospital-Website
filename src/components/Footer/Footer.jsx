import React from 'react'
import { Link } from 'react-router-dom'
import "./footer.css"
function Footer() {
  return (
    <div className='hospital-footer'>
      <div>
       <div >
         <div className='content-info'>
       <span><strong> MEDICAL EMERGENCY?</strong> {" "}CALL 100 OR GO TO NEAREST ER IMMEDIATELY.</span>
      </div>
      <div className='er-button'>
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
		<circle cx="12" cy="10" r="3" />
		<path d="M12 2a8 8 0 0 0-8 8c0 1.892.402 3.13 1.5 4.5L12 22l6.5-7.5c1.098-1.37 1.5-2.608 1.5-4.5a8 8 0 0 0-8-8" />
	</g>
</svg>FIND ER LOCATION

      </div>
       </div>
       <div className='right-side'>
        <span><strong>24/7 NURSE ADVICE LINE</strong></span>
        <div><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.554 6.24L7.171 2.335c-.39-.45-1.105-.448-1.558.006L2.831 5.128c-.828.829-1.065 2.06-.586 3.047a29.2 29.2 0 0 0 13.561 13.58c.986.479 2.216.242 3.044-.587l2.808-2.813c.455-.455.456-1.174.002-1.564l-3.92-3.365c-.41-.352-1.047-.306-1.458.106l-1.364 1.366a.46.46 0 0 1-.553.088a14.56 14.56 0 0 1-5.36-5.367a.46.46 0 0 1 .088-.554l1.36-1.361c.412-.414.457-1.054.101-1.465" />
</svg>
<a href='tel:+9779702131686'>+977 9702131686</a></div>
       </div>
      </div>

      <div className='footer-grid'>
        <div className='footer-col'>

          <div className='brand-title'>CITY GENERAL <br/>HOSPITAL</div>
          <ul className='footer-links'>
            <li><Link to="#"> Appointments</Link></li>
            <li><Link to="#"> Find a Doctor </Link></li>
            <li><Link to="#"> Patient Portal</Link></li>
            <li><Link to="#"> Pay a Bill</Link></li>
            <li><Link to="#"> Medical Records</Link></li>
            <li><Link to="#"> Visitor Info</Link></li>
           
          </ul>
        </div>
        <div className='footer-col'>
          <h3 className='col-heading'>OUR SERVICES</h3>
          <ul className='footer-links'>
            <li><Link to="#">Emergency Care</Link></li>
            <li><Link to="#">Cardiology</Link></li>
            <li><Link to="#">Pediatrics</Link></li>
            <li><Link to="#">Oncology</Link></li>
            <li><Link to="#">Orthopedics</Link></li>
            <li><Link to="#">Primary Care</Link></li>
            <li><Link to="#">Surgical Care</Link></li>
            <li><Link to="#">Womans's Health </Link></li>
          </ul>

        </div>
        <div className='footer-col'>
          <h3 className='col-heading'>LOCATIONS</h3>
          <a href='https://www.bing.com/maps/search?name=Helping+Hands+Community+Hospital&mepi=139%7E%7EEmbedded%7ELargeMapLink&FORM=MPSRPL&style=r&ss=id.ypid%3AYN6D5567D6FA71DD5B&q=Helping+Hands+Community+Hospital&ppois=27.719907760620117_85.34580993652344_Helping+Hands+Community+Hospital&cp=27.719908%7E85.345810&lvl=15'>
          <h4>CITY GENERAL <br/> MAIN BUILDING </h4>
          <p> We are always here for you. </p></a>
          <div className='contact-item'><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<g fill="none">
		<path fill="currentColor" d="M10.77 14.3L9.7 13.21c-.78-.78-1.17-1.16-1.32-1.64a2 2 0 0 1-.08-.67c.02-.5.3-.98.86-1.92c.43-.73.65-1.1.7-1.5a2 2 0 0 0 0-.54a4 4 0 0 0-.69-1.49L7.8 3.08c-.47-.8-.7-1.2-1.1-1.31s-.8.12-1.61.58l-1.14.64c-.46.26-.69.4-.93.68c-.24.3-.3.48-.4.83c-.63 1.97-1.22 6.7 4.47 12.4c5.69 5.68 10.42 5.11 12.4 4.49c.36-.12.54-.17.83-.41c.3-.24.43-.48.7-.94l.63-1.14c.46-.8.69-1.21.58-1.61s-.51-.63-1.32-1.1l-2.4-1.4c-.72-.41-1.08-.62-1.47-.68a2 2 0 0 0-.57 0c-.4.06-.75.28-1.47.7c-.93.57-1.4.85-1.9.87a2 2 0 0 1-.7-.08c-.47-.15-.85-.54-1.62-1.3" opacity=".2" />
		<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m10.02 13.46l.43.43c.54.54.8.8 1.1.99a3 3 0 0 0 2.5.3c.33-.1.66-.3 1.32-.68c.33-.2.5-.3.67-.37a2 2 0 0 1 1.37 0c.18.05.35.15.69.35l1.53.9c1.16.67 1.75 1 2.01 1.53a2 2 0 0 1 .22.8c.04.59-.3 1.17-.95 2.35c-.18.31-.27.47-.46.66a2 2 0 0 1-.86.51c-1.88.64-6.7 1.38-12.5-4.43S2.03 6.18 2.67 4.3c.08-.22.11-.32.26-.54c.05-.08.19-.24.25-.31c.2-.19.35-.27.66-.45C5 2.34 5.6 2 6.18 2.04a2 2 0 0 1 .81.22c.52.27.86.85 1.53 2.01L9.4 5.8c.2.34.3.52.37.7a2 2 0 0 1 0 1.34c-.07.17-.17.35-.38.7c-.4.66-.6 1-.7 1.33a3 3 0 0 0 .32 2.47c.18.3.46.57 1 1.13" />
	</g>
  </svg>
   <div>Main Switchboard:<br/>
       <a href="tel:11223344">1234567</a></div>
  </div> 
   <div className='contact-item'><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<g fill="none">
		<path fill="currentColor" d="M10.77 14.3L9.7 13.21c-.78-.78-1.17-1.16-1.32-1.64a2 2 0 0 1-.08-.67c.02-.5.3-.98.86-1.92c.43-.73.65-1.1.7-1.5a2 2 0 0 0 0-.54a4 4 0 0 0-.69-1.49L7.8 3.08c-.47-.8-.7-1.2-1.1-1.31s-.8.12-1.61.58l-1.14.64c-.46.26-.69.4-.93.68c-.24.3-.3.48-.4.83c-.63 1.97-1.22 6.7 4.47 12.4c5.69 5.68 10.42 5.11 12.4 4.49c.36-.12.54-.17.83-.41c.3-.24.43-.48.7-.94l.63-1.14c.46-.8.69-1.21.58-1.61s-.51-.63-1.32-1.1l-2.4-1.4c-.72-.41-1.08-.62-1.47-.68a2 2 0 0 0-.57 0c-.4.06-.75.28-1.47.7c-.93.57-1.4.85-1.9.87a2 2 0 0 1-.7-.08c-.47-.15-.85-.54-1.62-1.3" opacity=".2" />
		<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m10.02 13.46l.43.43c.54.54.8.8 1.1.99a3 3 0 0 0 2.5.3c.33-.1.66-.3 1.32-.68c.33-.2.5-.3.67-.37a2 2 0 0 1 1.37 0c.18.05.35.15.69.35l1.53.9c1.16.67 1.75 1 2.01 1.53a2 2 0 0 1 .22.8c.04.59-.3 1.17-.95 2.35c-.18.31-.27.47-.46.66a2 2 0 0 1-.86.51c-1.88.64-6.7 1.38-12.5-4.43S2.03 6.18 2.67 4.3c.08-.22.11-.32.26-.54c.05-.08.19-.24.25-.31c.2-.19.35-.27.66-.45C5 2.34 5.6 2 6.18 2.04a2 2 0 0 1 .81.22c.52.27.86.85 1.53 2.01L9.4 5.8c.2.34.3.52.37.7a2 2 0 0 1 0 1.34c-.07.17-.17.35-.38.7c-.4.66-.6 1-.7 1.33a3 3 0 0 0 .32 2.47c.18.3.46.57 1 1.13" />
	</g>
  </svg>
   <div>Appointments:<br/>
       <a href="tel:11223344">1234567</a></div>
  </div> 


        </div>
        <div className='footer-col'>
          <h3 className='col-heading'>About Us</h3>
          <ul className='footer-links'>
            <li><Link to="#"> Our Missions</Link></li>
            <li><Link to="#"> Leadership</Link></li>
            <li><Link to="#"> Careers</Link></li>
            <li><Link to="#"> News Room</Link></li>
            <li><Link to="#"> research & Education</Link></li>
            <li><Link to="#"> Community Health</Link></li>
           
          </ul>
          <div className='social-blocks'>
            <span className='social-lebals'> FOLLOW US:</span>
            <div className='social-icons'>
              <a href='#linkedin' aria-label="LinkedIn">in</a>
              <a href='#twitter' aria-label="X / Twitter">X</a>
              <a href='#facebook' aria-label="Facebook">f</a>
              <a href='#instagram' aria-label="Instagram">i</a>
            </div>
          </div>
          
        </div>
      </div>
      <div className="footer-bottom">
  <p>© 2026 City General Hospital. All Rights Reserved.</p>

  <div>
    <a href="#">Privacy Policy</a>
    <a href="#">HIPAA Notice</a>
    <a href="#">Terms of Use</a>
    <a href="#">Accessibility Statement</a>
    <a href="#">Non-Discrimination Notice</a>
  </div>
</div>

    </div>
  )
}

export default Footer
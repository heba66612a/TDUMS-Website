import React from 'react'
import { HashLink } from 'react-router-hash-link'
import { NavLink } from 'react-router-dom';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Button } from 'bootstrap';

const NavBar  = () => {
  return (

    
     <>

     <div className='nav1'>
      
       <NavLink to="/"><img src="images\logo.png" alt="" /></NavLink>

       <HashLink smooth to="/#pag5">
    <button className="nav-btn">اتصل بنا</button>
  </HashLink>
      
     </div>
     
            <Navbar bg="dark" expand="lg">
                <Container>
                  
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="navlinks justify-content-end">
                            <HashLink to="/#pag5">اتصل بنا </HashLink>
                            <HashLink to="/#pag4">صور</HashLink>
                             <HashLink to="/#pag3">أقسام</HashLink>
                             <HashLink to="/#pag2">احصائيات</HashLink>
                            <HashLink to="/#pag1">مواصفات البرنامج</HashLink>
                           
                  
                          
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar >
            {/* end navbar  */}
        </>
  )
}



export default NavBar 
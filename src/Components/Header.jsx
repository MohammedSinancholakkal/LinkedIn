import React from "react";
import "./Header.css"; 





function Header() {



  return (
 <main>
 <nav className="navbar container">
      <div className="logo text-primary">
        Linked
        <i className="fa-brands fs-3 fa-linkedin"></i>
      </div>

      <div className="menu ms-auto">
        <div className="menu-content"><i className="fa-solid fa-rocket"></i><span>Top Content</span></div>
        <div className="menu-content"><i className="fa-solid fa-users-rectangle"></i><span>People</span></div>
        <div className="menu-content"><i className="fa-solid fa-book"></i> <span>Learning</span></div>
        <div className="menu-content"><i className="fa-solid fa-briefcase"></i><span>Jobs</span></div>
        <div className="menu-content"><i className="fa-solid fa-gamepad"></i> <span>Games</span></div>
        <div>
            <div className="d-flex gap-2">
        <div  className="menu-content-app"><i className="fa-solid fa-laptop"></i> <span>Get the app</span></div>
            </div>

        </div>
      </div>

      <div className="auth">
        <button className="signin ms-4">Sign in</button>
        <button className="join">Join now</button>
      </div>
    </nav>
    </main>


    
  );
}

export default Header;

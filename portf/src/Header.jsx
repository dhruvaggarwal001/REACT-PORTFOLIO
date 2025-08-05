import React from "react";
const Header = () => {
    return (
        <div>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", 
                position: "relative", padding: "20px"}}>
                <h1 style={{fontSize: "40px", paddingBottom: "50px", position: "absolute"}}>Dhruv Aggarwal</h1>
                <h2 style={{position: "relative", fontSize: "27px", 
                    paddingTop: "50px", fontStyle: "italic"}}>(Front-End Developer)</h2>
                <div>
                    <a style={{fontSize: "20px", fontWeight: "700", color: "brown", 
                    textDecoration: "none", paddingRight: "50px"}} href="https://www.linkedin.com/in/dhruv-aggarwal-38a7232b8/">
                        LinkedIn</a>
                    <a style={{fontSize: "20px", fontWeight: "700", color: "brown", 
                    textDecoration: "none", paddingRight: "50px"}} href="dhruvaggarwal5314@gmail.com">
                        E-Mail</a>
                    <a style={{fontSize: "20px", fontWeight: "700", color: "brown", 
                    textDecoration: "none", paddingRight: "50px"}} href="https://github.com/dhruvaggarwal001">
                        Github</a>
                </div>
            </div>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <img style={{width: "200px", height: "200px"}} src="https://static-files.cricket-australia.pulselive.com/headshots/288/10917-camedia.png" alt="" />
                <p style={{fontSize: "25px", fontStyle: "italic", paddingTop: "70px"}}>I am a passionate and versatile Front-End Developer with a strong foundation in Data Structures & Algorithms in 
Java and ability to design and implement scalable solutions. Currently pursuing B.TECH in Information 
Technology, I specialize in modern web technologies such as HTML, CSS, Javascript and ReactJs.</p>
            </div>
            <br />
            <hr style={{marginLeft: "20px", marginRight: "10px"}} />
            <h1 style={{margin: "25px"}}>Projects: </h1>
        </div>
    )
}

export default Header
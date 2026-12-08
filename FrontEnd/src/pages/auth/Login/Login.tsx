

import Button from "../../../Components/Common/Button/Button"

function Login() {

  return (
    <section id="main" className="wd-login-background">
        <div className="container-fluid" >
            <div className="row min-vh-100">
                <div 
                    className="col-12 col-md-5 wd-login-panel" 
                    // style={{backgroundColor: "#EFEFEF", width: "35%", height: "100vh", textAlign: "center", boxShadow: "0px 0px 300px rgba(0, 0, 0, 1)"}}
                    >
                    <div 
                        className="wd-logo-container" 
                        // style={{height: "20%", display: "flex", justifyContent: "center", alignItems: "center"}}
                        >
                        <img 
                            src="./src/assets/images/LogoWellDone.png" 
                            alt="WellDone Logo" 
                            className="wd-logo" 
                            // style={{width: "80%", height: "auto"}} 
                            />
                    </div> 
                    <div 
                        className="wd-welcome-message"
                        // style={{height: "10%", display: "flex", justifyContent: "center", alignItems: "center"}}
                        >
                        <h1 
                            className="pacifico-regular" 
                            // style={{color: "#333333", fontSize: "2.5rem"}}
                            >
                                Bienvenido de Nuevo
                        </h1>
                    </div>

                    <div 
                        className="wd-login-form" 
                        // style={{width: "100%", height: "40%"}}
                        >
                        <h4 
                            className="arimo-regular" 
                            // style={{color: "Black", fontSize: "1.2rem", margin: "0 0 10px 50px", textAlign: "left" }}
                            >
                            Usuario
                        </h4>
                        <input 
                            type="text" 
                            className="wd-input" 
                            placeholder="Ingrese su usuario">

                        </input>
                        <h4 
                            className="arimo-regular" 
                        // style={{color: "Black", fontSize: "1.2rem", margin: "0 0 10px 50px", textAlign: "left"}}
                            >
                            Contraseña
                        </h4>
                        <input 
                            type="password" 
                            className="wd-input" 
                            placeholder="Ingrese su contraseña" 
                            // style={{marginBottom: "10px"}}
                        >

                        </input>
                        <div 
                            className="wd-remember-me" 
                            // style={{textAlign: "left", marginLeft: "50px"}}
                            >
                            <input 
                                type="checkbox" 
                                id="remember-me" 
                                // style={{marginRight: "10px"}} 
                                />
                            <label 
                                htmlFor="remember-me" 
                                className="arimo-regular-bold"
                                >
                                    Recordarme
                                </label>
                            <div 
                                className="wd-forgot-password" 
                                // style={{textAlign: "right", marginRight: "50px", marginTop: "10px", marginBottom: "20px"}}
                                >
                                <a 
                                    href="#" 
                                    // style={{color: "#007BFF", textDecoration: "none"}} 
                                    className="arimo-regular-bold">
                                        ¿Olvidaste tu contraseña?
                                </a>
                            </div>
                        </div>
                    </div>
                    

                <div 
                    className="login-button" 
                    // style={{width: "100%", height: "20%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}
                    >
                    <Button
                        label="Iniciar Sesión"
                        variant="primary"
                        onClick={() => console.log("Login button clicked!")}/>
                    <div 
                        className="wd-login-form login-button" 
                        // style={{textAlign: "center", marginTop: "20px"}}
                        >
                        <p 
                            className="arimo-regular-bold">
                            ¿No tienes una cuenta? 
                            <a href="#" 
                        // style={{color: "#007BFF",   textDecoration: "none"}} className="arimo-regular-bold"
                            >
                                Regístrate aquí
                            </a>
                         </p>
                    </div>

                </div>
            </div>
            </div>
            </div>
        
        
    </section>
  )
}

export default Login

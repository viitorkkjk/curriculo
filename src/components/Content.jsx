import React from 'react';
import curriculoft from "../assets/curriculoft.jpg"
import './Content.css';

const Content = () => {
  return (
    
    <div className='card'>

      <div className='infos'>
        <h2>Currículo</h2>
        <p>Aluno do Colégio Raphael Di Santo, cursando Tecnico em informática no 3° Ano do ensino médio. Gosto de programação, e principalmente frontend. Já fiz alguns projetos na escola, mas nada profissional. Tenho facilidade em matemática e interesse por economia, que é o caminho que eu quero seguir.</p>
        <p className='email'>Email: viarvellos@gmail.com</p>
        
        <div className='projetos'>
          <h3>Projetos</h3>
          <p>clique nos links abaixo para acessar:</p>
          <div className='lista'>
            <a href="https://clima-3b.vercel.app/">Previsão do tempo</a>
            <a href="https://trabalho-1tri-discord.vercel.app/">Recriação de login do Discord (para celular)</a>
            <a href="https://login-2b.vercel.app/">Modelo de login e cadastro</a>
          </div>

        </div>

      <button className="btn linkedin" onClick={()=> window.open("https://www.linkedin.com/in/victor-arvellos-029271371/")}>Linkedin</button>
      
      </div>

      <div className='foto'>
        <img src={curriculoft} alt="foto" />
      </div>

    </div>
  );
};

export default Content;

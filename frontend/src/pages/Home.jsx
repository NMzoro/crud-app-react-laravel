import React from 'react';

export default function Home() {
  return (
    <section className="d-flex align-items-center vh-100">
      <div className="container text-center">
        <h2 className="display-4 fw-bold mb-3">Bienvenue sur mon projet fullstack</h2>
        <p className="lead mb-4">
          Une application moderne avec un frontend <strong>React.js</strong> performant,  
          un backend <strong>Laravel REST API</strong>, et des échanges sécurisés via <strong>axios</strong>.
        </p>
        <small className="text-muted">
          Technologies utilisées : React.js, Laravel, REST API, axios, Bootstrap
        </small>
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <header data-bs-theme="dark">
        <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-dark">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              Tec Smile
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <ul className="navbar-nav me-auto mb-2 mb-md-0">
                <li className="nav-item" key="inicio">
                  <Link className="nav-link active" href="/">
                    Início
                  </Link>
                </li>
                <li className="nav-item" key="servicos">
                  <Link className="nav-link" href="/servicos">
                    Serviços
                  </Link>
                </li>
                <li className="nav-item" key="contato">
                  <Link className="nav-link" href="/contato">
                    Contato
                  </Link>
                </li>
              </ul>

              {/* ESTE É O LINK CORRIGIDO */}
              {/* Ele usa o <Link> do Next.js para navegar 
                  para a 'pasta' /dashboard */}
              <Link href="/dashboard" className="btn btn-outline-light me-2">
                Área Restrita
              </Link>
              <Link href="/register" className="btn btn-outline-light me-2">
                Register
              </Link>

              <form className="d-flex" role="search">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Pesquisar"
                />
                <button className="btn btn-outline-success" type="submit">
                  Buscar
                </button>
              </form>
            </div>
          </div>
        </nav>
      </header>

      <main>
        {/* Aqui vai todo o conteúdo do seu <main> do index.html */}
        <svg xmlns="http://www.w3.org/2000/svg" className="d-none">
          <symbol id="check2" viewBox="0 0 16 16">
            <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"></path>
          </symbol>
          <symbol id="circle-half" viewBox="0 0 16 16">
            <path d="M8 15A7 7 0 1 0 8 1v14zm0 1A8 8 0 1 1 8 0a8 8 0 0 1 0 16z"></path>
          </symbol>
          <symbol id="moon-stars-fill" viewBox="0 0 16 16">
            <path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z"></path>
            <path d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.734 1.734 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.734 1.734 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.734 1.734 0 0 0 1.097-1.097l.387-1.162zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.156 1.156 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.156 1.156 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732L13.863.1z"></path>
          </symbol>
          <symbol id="sun-fill" viewBox="0 0 16 16">
            <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"></path>
          </symbol>
        </svg>
        <div className="dropdown position-fixed bottom-0 end-0 mb-5 bd-mode-toggle">
          <button
            className="btn btn-bd-primary py-2 dropdown-toggle d-flex align-items-center"
            id="bd-theme"
            type="button"
            aria-expanded="false"
            data-bs-toggle="dropdown"
            aria-label="Toggle theme (auto)"
            style={{ transform: "scale(0.15)" }}
          >
            <svg className="bi my-1 theme-icon-active" aria-hidden="true">
              <use href="#circle-half"></use>
            </svg>
            <span className="visually-hidden" id="bd-theme-text">
              Toggle theme
            </span>
          </button>
          <ul
            className="dropdown-menu dropdown-menu-end shadow"
            aria-labelledby="bd-theme-text"
          >
            <li>
              <button
                type="button"
                className="dropdown-item d-flex align-items-center"
                data-bs-theme-value="light"
                aria-pressed="false"
              >
                <svg className="bi me-2 opacity-50" aria-hidden="true">
                  <use href="#sun-fill"></use>
                </svg>
                Light
                <svg className="bi ms-auto d-none" aria-hidden="true">
                  <use href="#check2"></use>
                </svg>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="dropdown-item d-flex align-items-center"
                data-bs-theme-value="dark"
                aria-pressed="false"
              >
                <svg className="bi me-2 opacity-50" aria-hidden="true">
                  <use href="#moon-stars-fill"></use>
                </svg>
                Dark
                <svg className="bi ms-auto d-none" aria-hidden="true">
                  <use href="#check2"></use>
                </svg>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="dropdown-item d-flex align-items-center active"
                data-bs-theme-value="auto"
                aria-pressed="true"
              >
                <svg className="bi me-2 opacity-50" aria-hidden="true">
                  <use href="#circle-half"></use>
                </svg>
                Auto
                <svg className="bi ms-auto d-none" aria-hidden="true">
                  <use href="#check2"></use>
                </svg>
              </button>
            </li>
          </ul>
        </div>
        <div
          id="myCarousel"
          className="carousel slide mb-6"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#myCarousel"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#myCarousel"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#myCarousel"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="https://images.pexels.com/photos/3845625/pexels-photo-3845625.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Mulher sorrindo no dentista"
                className="bd-placeholder-img"
                width="100%"
                height="100%"
              />
              <div className="container">
                <div className="carousel-caption text-start">
                  <h1>Seu Sorriso, Nossa Paixão.</h1>
                  <p className="opacity-75">
                    Na Tec Smile, combinamos tecnologia de ponta e atendimento
                    humanizado para oferecer a você a melhor experiência
                    odontológica.
                  </p>
                  <p>
                    <Link className="btn btn-lg btn-primary" href="/dashboard">
                      Agende sua Avaliação
                    </Link>
                  </p>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img
                src="https://www.phileodontologia.com.br/wp-content/uploads/2025/09/phileodontologia30.jpg"
                alt="Clínica moderna"
                className="bd-placeholder-img"
                width="100%"
                height="100%"
              />
              <div className="container">
                <div className="carousel-caption">
                  <h1>Tecnologia e Conforto.</h1>
                  <p>
                    Ambientes modernos e equipamentos de última geração para
                    garantir um tratamento eficiente e confortável.
                  </p>
                  <p>
                    <Link className="btn btn-lg btn-primary" href="/clinica">
                      Conheça a Clínica
                    </Link>
                  </p>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img
                src="https://www.udc.edu.br/web/noticias/images/noticia21-01.jpg"
                alt="Especialistas qualificados"
                className="bd-placeholder-img"
                width="100%"
                height="100%"
              />
              <div className="container">
                <div className="carousel-caption text-end">
                  <h1>Especialistas Qualificados.</h1>
                  <p>
                    Nossa equipe é formada por profissionais dedicados e
                    apaixonados por transformar sorrisos.
                  </p>
                  <p>
                    <Link className="btn btn-lg btn-primary" href="/dentistas">
                      Nossos Dentistas
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Anterior</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Próximo</span>
          </button>
        </div>

        <div className="container marketing">
          <div className="row">
            <div className="col-lg-4">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRvXWIoKh0z84XuDNNd8cQG1IAgl8NrH0-bA&s"
                alt="Clareamento Dental"
                className="bd-placeholder-img rounded-circle"
                width="140"
                height="140"
              />
              <h2 className="fw-normal">Clareamento Dental</h2>
              <p>
                Tenha um sorriso mais branco e radiante com nossas técnicas de
                clareamento a laser e caseiro.
              </p>
              <p>
                <Link
                  className="btn btn-secondary"
                  href="/servicos/clareamento"
                >
                  Ver detalhes &raquo;
                </Link>
              </p>
            </div>

            <div className="col-lg-4">
              <img
                src="https://laserodonto.com.br/wp-content/uploads/2021/08/implante-dentario-de-porcelana-01.jpg"
                alt="Implantes"
                className="bd-placeholder-img rounded-circle"
                width="140"
                height="140"
              />
              <h2 className="fw-normal">Implantes</h2>
              <p>
                Recupere a função e a estética do seu sorriso com implantes
                dentários de alta qualidade. Soluções seguras e duradouras.
              </p>
              <p>
                <Link className="btn btn-secondary" href="/servicos/implantes">
                  Ver detalhes &raquo;
                </Link>
              </p>
            </div>

            <div className="col-lg-4">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgW_xiN4jer_E9OoZuv5uty3gmOeqknOJKFA&s"
                alt="Ortodontia"
                className="bd-placeholder-img rounded-circle"
                width="140"
                height="140"
              />
              <h2 className="fw-normal">Ortodontia</h2>
              <p>
                Oferecemos desde aparelhos convencionais aos mais modernos
                alinhadores invisíveis para corrigir seu sorriso de forma
                discreta e eficaz.
              </p>
              <p>
                <Link className="btn btn-secondary" href="/servicos/ortodontia">
                  Ver detalhes &raquo;
                </Link>
              </p>
            </div>
          </div>

          <hr className="featurette-divider" />
          <div className="row featurette">
            <div className="col-md-7">
              <h2 className="featurette-heading fw-normal lh-1">
                Diagnóstico Digital e Planejamento.
                <span className="text-body-secondary">
                  Precisão que você vê.
                </span>
              </h2>
              <p className="lead">
                Utilizamos scanners intraorais e softwares de planejamento 3D
                para criar um plano de tratamento totalmente personalizado e
                preciso, permitindo que você visualize o resultado antes mesmo
                de começar.
              </p>
            </div>
            <div className="col-md-5">
              <img
                src="https://www.topnewstech.com.br/wp-content/uploads/2021/04/Diagn%C3%B3stico-digital-interdisciplinar-e-planejamento.-820x516.jpg"
                alt="Diagnóstico Digital"
                className="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto"
                width="500"
                height="500"
              />
            </div>
          </div>
          <hr className="featurette-divider" />
          <div className="row featurette">
            <div className="col-md-7 order-md-2">
              <h2 className="featurette-heading fw-normal lh-1">
                Atendimento Humanizado.
                <span className="text-body-secondary">Cuidamos de você.</span>
              </h2>
              <p className="lead">
                Acreditamos que uma visita ao dentista pode ser uma experiência
                tranquila e positiva. Nossa equipe está preparada para oferecer
                um atendimento acolhedor e tirar todas as suas dúvidas,
                garantindo seu conforto e segurança.
              </p>
            </div>
            <div className="col-md-5 order-md-1">
              <img
                src="https://i0.wp.com/blog.binds.co/wp-content/uploads/2019/06/paciente-recep%C3%A7%C3%A3o-hospital.jpg?fit=2000%2C1333&ssl=1"
                alt="Atendimento Humanizado"
                className="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto"
                width="500"
                height="500"
              />
            </div>
          </div>
          <hr className="featurette-divider" />
          <div className="row featurette">
            <div className="col-md-7">
              <h2 className="featurette-heading fw-normal lh-1">
                Prevenção é o Melhor Remédio.
                <span className="text-body-secondary">
                  Sorriso saudável sempre.
                </span>
              </h2>
              <p className="lead">
                Incentivamos um programa de acompanhamento e profilaxia para
                manter sua saúde bucal em dia, evitando problemas futuros e
                garantindo que seu sorriso permaneça sempre bonito e saudável.
              </p>
            </div>
            <div className="col-md-5">
              <img
                src="https://www.acillimeira.com.br/images/upload/images/Estetica_do_sorriso.jpg"
                alt="Prevenção"
                className="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto"
                width="500"
                height="500"
              />
            </div>
          </div>
          <hr className="featurette-divider" />
        </div>

        <footer className="container">
          <p className="float-end">
            <Link href="#">Voltar ao topo</Link>
          </p>
          <p>
            &copy; 2024–2025 Tec Smile, Inc. &middot;
            <Link href="/privacidade">Privacidade</Link> &middot;{" "}
            <Link href="/termos">Termos</Link>
          </p>
        </footer>
      </main>
    </>
  );
}

import { useState } from 'react'
import './App.css'
import max from './assets/max.webp'
import tenis from './assets/tenis.avif'
import airjordan from './assets/airjordan.webp'
import fortnite from './assets/fortnite.jpg'
import novidadeAir from './assets/novidade Air.png'
import promo from './assets/promo.png'
import just from './assets/just.jpg'
import logonike from './assets/logonike.jpg'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={fortnite} alt="Slide 1" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={novidadeAir} alt="Slide 2" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={promo} alt="Slide 3" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={just} alt="Slide 3" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={tenis} alt="" className="img-card" />
              <h2 className="titulo-card">Tênis Nike Air Max Plus </h2>
              <p className="desc">Expresse toda sua atitude com o Nike Air Max Plus</p>
              <p className="preco">R$ 499,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (72)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={max} alt="" className="img-card" />
              <h2 className="titulo-card">Tênis NIKE Air Max </h2>
              <p className="desc">Conheça Airphoria no Fortnite:Tênis NIKE Air Max</p>
              <p className="preco">R$ 399,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span> (15)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={airjordan} alt="" className="img-card" />
              <h2 className="titulo-card">Tênis NIKE Air Jordan</h2>
              <p className="desc">Clássico absoluto com visual retrô, inspirado no modelo original de 1985. Cabedal em couro nas cores vermelho, branco e preto, com acabamento envelhecido para um toque vintage.</p>
              <p className="preco">R$ 1.599,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (302)</div>
              <div className="off">Novidade!</div>
            </div>
          </a>

        </section>
        <section className="destaque">

        <iframe width="560" height="315" src="https://www.youtube.com/embed/Bcpu-jqAL6w?si=a-bG8Bil9LlXDBWQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

        </section>
        
        <footer>

          <img src={logonike} alt="" className="logo-footer" />

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App

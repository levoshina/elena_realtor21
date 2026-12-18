import { illustrations } from "../data/visuals";
import { ResponsiveImage } from "./ResponsiveImage";
import villa from "../assets/editorial/pricing/villa.svg";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="section pricing"
      aria-labelledby="pricing-title"
    >
      <div className="container">
        <div className="service-heading">
          <div className="service-overview">
            <h2 id="pricing-title">Стоимость услуг</h2>
            <p>
              {
                "  при покупке, продаже недвижимости, зависти от сложности проведения сделки, количества необходимых операций, от стоимости недвижимости,  от условий покупки квартиры, местоположения объекта и многих других факторов. "
              }
            </p>
            <p className="pricing-commission">
              {"Средняя комиссия за  проведения сделки составляет "}
              <strong>3%</strong>
              <span>{" от стоимости недвижимости. "}</span>
            </p>
          </div>
          <div className="service-scene">
            <ResponsiveImage
              image={illustrations.pricing}
              sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1248px) calc((100vw - 88px) / 2), 580px"
            />
          </div>
        </div>
        <div className="pricing-notes">
          <img src={villa} alt="" width="360" height="200" loading="lazy" />
          <div>
            <p className="pricing-consultation">
              Вы всегда можете получить <em>бесплатную консультацию</em>
            </p>
            <p>
              {
                "     Сделки с недвижимостью — это многомиллионные сделки. Опыт агента поможет избежать серьезных ошибок, сэкономит время и деньги"
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

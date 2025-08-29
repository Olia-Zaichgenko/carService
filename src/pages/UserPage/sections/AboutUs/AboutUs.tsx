import classes from './AboutUs.module.scss';
import carService from '../../../../assets/img/img-carService.svg';
import Guarantee from "../../components/Guarantee.tsx";

function AboutUs() {
    const Guarantees = ['результатов', 'сроков', 'скорости'];

  return (
   <section className={classes.sectionAboutUS}>
       <div className={classes.container}>
           <img src={carService}/>
           <div className={classes.description}>
               <h2>О нас</h2>
               <div className={classes.guarantees}>
                   {Guarantees.map((el=>(
                       <Guarantee text={el}/>
                   )))}
               </div>
               <div className={classes.text}>
                   Продукты и технические решения сертифицированы,
                   соответствуют предъявляемым стандартам безопасности.
                   Сервисный центр имеет собственную производственную
                   базу и обладает всеми современными технологиями
                   изготовления салонов авто. <br/>
                   <br/>
                   Мы используем только официальные запчасти и
                   современное оборудование, а в нашем штате трудятся
                   настоящие профессионалы.
               </div>
           </div>
       </div>
   </section>
  )
}

export default AboutUs

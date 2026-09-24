import '../Style/neonStyle.css'
import DrVandanaPic from '../assets/DrVandanaPic.jpg'
import akBansal from '../assets/akBansal.jpg'
import { Link } from 'react-router-dom'

const About = () => {
    return (
        <>
            <section id='about' className="text-gray-600 w-11/12 mx-auto mt-14 body-font">
                <div className="container mx-auto flex px-3 py- md:flex-row flex-col items-center">
                    <div className="pt-5 pb-0 md:w-96 w-5/6 ">
                        <img className=" object-cover object-center rounded-tl-3xl rounded-2xl border-l-8 border-red-800 w-96" alt="Dr Vandana Bansal Image" src={DrVandanaPic} />
                    </div>
                    <div className="lg:flex-grow md:rounded-r-2xl my-2 md:w-1/2 py-3 pr-1 lg:pl-8 md:pl-8 flex flex-col md:items-start text-center md:text-left items-center ">
                        <h1 className="title-font sm:text-3xl text-2xl md:mb-2 font-medium text-rose-800"> Dr. Vandana Bansal
                        </h1>
                        <p className="mb-8 md:text-left text-sm leading-relaxed text-justify"> DR. VANDANA BANSAL – MBBS, DGO, MS, D.Phil (Gold Medalist) FCGP is one of the renowned and Senior Gynaecologists, High Risk Pregnancy Care, Infertility & IVF and Obstetricians of the state of Uttar Pradesh. She is specialized in Laparoscopy and Hysteroscopic Surgery. Besided, she is Director of 200-bedded, multi-speciality Jeevan Jyoti Hospital, Arpit Test Tube Baby Centre Allahabad.<span className='text-rose-700'> know more </span></p>
                    </div>
                </div>
                <hr className='md:invisible' />
                <div className="container mx-auto flex px-3 py- md:flex-row flex-col items-center">
                    <div className="lg:flex-grow md:rounded-l-2xl md:w-1/2 py-5 pr-1 lg:pl-8 md:pl-8 flex flex-col md:items-start text-center md:text-left items-center ">
                        <h1 className="title-font sm:text-3xl text-2xl md:mb-2 font-medium text-left text-rose-800"> Late Dr. Ashvini Kumar Bansal
                        </h1>

                        <p className="mb-8 md:text-left text-sm leading-relaxed text-justify"> DR. Late Dr. Ashwini Kumar Bansal was one of the most renowned Senior Laparoscopic and General Surgeons, with a heart of gold. He was a leading specialist in Male Infertility in the state of Uttar Pradesh. He was the Founder and Director of the 210-bed Multi speciality & Super speciality Jeevan Jyoti Group of Hospitals, Allahabad. <span className='text-rose-700'> know more </span></p>
                    </div>
                    <div className="pb-5 md:w-96  w-5/6 ">
                        <img className=" object-cover object-center rounded-br-3xl border-e-8 border-red-800 w-96 rounded-2xl" alt="Dr A.K. Bansal Image" src={akBansal} />
                    </div>
                </div>
            </section>
        </>
    )
}

export default About








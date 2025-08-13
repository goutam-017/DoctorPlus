import appointment_img from './appointment_img.png'
import appointment from './appointment.gif'
import header_img from './header_img.jpg'
import call from './call.png'
import email from './email.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.png'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import mail_icon from './mail_icon.svg'
import lock_icon from './lock_icon.svg'
import person_icon from './person_icon.svg'
import doctor from './doctor.gif'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import doc16 from './doc16.png'
import doc17 from './doc17.png'
import doc18 from './doc18.png'
import doc19 from './doc19.png'
import doc20 from './doc20.png'
import doc21 from './doc21.png'
import doc22 from './doc22.png'
import doc23 from './doc23.png'
import doc24 from './doc24.png'
import toolkit from './toolkit.gif'
import marker from './marker.png'

import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    appointment,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    toolkit,
    doctor,
    dropdown_icon,
    upload_icon,
    mail_icon,
    lock_icon,
    person_icon,
    call,
    email,
    marker
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Lalatendu Mohanty',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '10 Years',
        about: 'Dr. Lalatendu Mohanty has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 150,
        address: {
            line1: 'Sailashree Vihar, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Jyotshnamayee Das',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MD, MBBS',
        experience: '10 Years',
        about: 'Dr. Jyotshnamayee Panda has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 600,
        address: {
            line1: 'Station road, Patia',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Hemanta Kumar Kar',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MD, Dermatology, Venereology and Leprosy',
        experience: '12 Years',
        about: 'Dr. Hemanta Kumar Kar has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 198,
        address: {
            line1: 'Near Buddha Jayanti Park, Niladhri Vihar',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Reshmi Mishra',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MD, Pediatrics',
        experience: '12 Years',
        about: 'Dr. Reshmi Mishra has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 400,
        address: {
            line1: 'Sailashree Vihar Phase-2, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Santosh Kumar Dash',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS,MD (Internal Medicine), DM (Neurology)',
        experience: '12 Years',
        about: 'Dr. Santosh Kumar Dash has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 350,
        address: {
            line1: 'Damana, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. OM Mishra',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS,MD(Internal Medicine), DM(Neurology)',
        experience: '14 Years',
        about: 'Dr. OM Mishra has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 350,
        address: {
            line1: 'Patia',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Shubhransu Patro',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '11 Years',
        about: 'Dr. Shubhransu Patro has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 200,
        address: {
            line1: 'Raghunathpur, Patia',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Mousumi Acharya',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MD, DNB,FRM',
        experience: '11 Years',
        about: 'Dr. Mousumi Acharya has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 600,
        address: {
            line1: 'Maitri Vhiar, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Mitanjali Sethy',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MD, Dermatology, Venereology and Leprosy',
        experience: '10 Years',
        about: 'Dr. Mitanjali Sethy has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 300,
        address: {
            line1: 'Sishu Vihar, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Manas Ranjan Behera',
        image: doc10,
        speciality: 'Pediatricians',
        degree: 'MD, Pediatrics',
        experience: '10 Years',
        about: 'Dr. Manas Ranjan Behera has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 449,
        address: {
            line1: 'Baradevi Colony, Patia',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Kanhu Charan Das',
        image: doc11,
        speciality: 'Gastroenterologist',
        degree: 'MD,MBBS',
        experience: '15 Years',
        about: 'Dr. Kanhu Charan Das has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 200,
        address: {
            line1: 'Sikharchandi Vihar, Patia',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Rajalaxmi Satapathy',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS,MD(Internal Medicine), DM(Neurology)',
        experience: '12 Years',
        about: 'Dr. Rajalaxmi Satapathy has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 350,
        address: {
            line1: 'Adimata Colony, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Piyali Sengupta',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '10 Years',
        about: 'Dr. Piyali Sengupta has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 300,
        address: {
            line1: 'RBI Colony, Nayapali',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Pramila Jena',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MD, DNB',
        experience: '11 Years',
        about: 'Dr. Pramila Jena has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 559,
        address: {
            line1: 'Jayadev Vihar',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. CR Srinivas',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MD, Dermatology, Venereology and Leprosy',
        experience: '10 Years',
        about: 'Dr. CR Srinivas has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 298,
        address: {
            line1: 'Sailashree Vihar Phase-1, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc16',
        name: 'Dr. Preetam Nath',
        image: doc16,
        speciality: 'Gastroenterologist',
        degree: 'MBBS, MD(General Medicine), DM(Gastroenterology)',
        experience: '14 Years',
        about: 'Dr. Preetam Nath has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 150,
        address: {
            line1: 'Lumbini Vihar, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc17',
        name: 'Dr. Barsha Baishali',
        image: doc17,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '10 Years',
        about: 'Dr. Barsha Baishali has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 150,
        address: {
            line1: 'Defence Colony, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc18',
        name: 'Dr. Asima Das',
        image: doc18,
        speciality: 'Gynecologist',
        degree: 'MD, MBBS',
        experience: '10 Years',
        about: 'Dr. Asima Das has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 600,
        address: {
            line1: 'Niladhri Vihar Sector-2, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc19',
        name: 'Dr. Riya Kumari',
        image: doc19,
        speciality: 'Dermatologist',
        degree: 'MD, Dermatology, Venereology and Leprosy',
        experience: '10 Years',
        about: 'Dr. Riya Kumari has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 300,
        address: {
            line1: 'Sailashree Vihar Phase-4, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc20',
        name: 'Dr. Ananta Kumar Agasti',
        image: doc20,
        speciality: 'Gastroenterologist',
        degree: 'MD, DM(Gastro)',
        experience: '12 Years',
        about: 'Dr. Ananta Kumar Agasti has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 250,
        address: {
            line1: 'Niladhri Vihar Sector-5, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc21',
        name: 'Dr. Nirmal Kumar Das',
        image: doc21,
        speciality: 'Pediatricians',
        degree: 'MD, Pediatrics',
        experience: '15 Years',
        about: 'Dr. Nirmal Kumar Das has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 450,
        address: {
            line1: 'HIG Colony, Niladhri Vihar, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc22',
        name: 'Dr. Biswamohan Mishra',
        image: doc22,
        speciality: 'Neurologist',
        degree: 'MBBS,MD(Internal Medicine), DM(Neurology)',
        experience: '10 Years',
        about: 'Dr. Biswamohan Mishra has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 550,
        address: {
            line1: 'Mahavir Nagar, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc23',
        name: 'Dr. Sibabratta Patnaik',
        image: doc23,
        speciality: 'Pediatricians',
        degree: 'MD, Pediatrics',
        experience: '10 Years',
        about: 'Dr. Sibabratta Patnaik has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 350,
        address: {
            line1: 'Shree Vihar Phase-1, Chandrasekharpur',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
    {
        _id: 'doc24',
        name: 'Dr. Bijay Mishra',
        image: doc24,
        speciality: 'Gastroenterologist',
        degree: 'MD, DM (Gastro)',
        experience: '15 Years',
        about: 'Dr. Bijay Mishra has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 200,
        address: {
            line1: 'Vani Vihar',
            line2: 'Bhubaneswar, Odisha, INDIA'
        }
    },
]
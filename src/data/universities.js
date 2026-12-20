/**
 * University directory data for CGPA Helper.
 * Sorted in order of country priority: India first, then popular international countries (US, UK, Canada),
 * and finally Bangladesh and Pakistan.
 */
export const universities = [
  // India
  {
    slug: 'iit-delhi-gpa-calculator',
    abbreviation: 'IIT Delhi',
    name: 'Indian Institute of Technology Delhi',
    location: 'New Delhi, India',
    country: 'India',
    description: 'IIT Delhi is a premier public engineering and research institute in India, recognized globally for academic excellence and top-tier technical training.',
    est: '1961',
    system: 'cbse-ugc-india',
    website: 'https://home.iitd.ac.in'
  },
  {
    slug: 'icse-board-gpa-calculator',
    abbreviation: 'ICSE Board',
    name: 'Indian Certificate of Secondary Education (ICSE)',
    location: 'New Delhi, India (National Board)',
    country: 'India',
    description: 'The Indian Certificate of Secondary Education (ICSE) is an examination conducted by the Council for the Indian School Certificate Examinations (CISCE) for Class 10 in India, using a standard 9-point grading scale.',
    est: '1958',
    system: 'icse-board',
    website: 'https://cisce.org',
    isBoard: true
  },
  {
    slug: 'cbse-board-cgpa-calculator',
    abbreviation: 'CBSE Board',
    name: 'Central Board of Secondary Education (CBSE)',
    location: 'New Delhi, India (National Board)',
    country: 'India',
    description: 'The Central Board of Secondary Education (CBSE) is a national level board of education in India for public and private schools, controlled and managed by the Government of India.',
    est: '1929',
    system: 'cbse-ugc-india',
    website: 'https://www.cbse.gov.in',
    isBoard: true
  },
  {
    slug: 'state-board-cgpa-calculator',
    abbreviation: 'State Boards',
    name: 'Indian State Boards of Education',
    location: 'India (Various States)',
    country: 'India',
    description: 'State Boards of Education are governing authorities of school education in different states of India. They design curriculum, conduct exams, and award marksheets for classes 10 and 12.',
    est: '1950',
    system: 'cbse-ugc-india',
    website: '',
    isBoard: true
  },
  {
    slug: 'igcse-board-gpa-calculator',
    abbreviation: 'IGCSE',
    name: 'International General Certificate of Secondary Education (IGCSE)',
    location: 'Cambridge, United Kingdom (International)',
    country: 'United Kingdom',
    description: 'The International General Certificate of Secondary Education (IGCSE) is an internationally recognized English language curriculum for school pupils, designed by Cambridge Assessment International Education.',
    est: '1988',
    system: 'icse-board',
    website: 'https://www.cambridgeinternational.org',
    isBoard: true
  },
  {
    slug: 'iit-bombay-gpa-calculator',
    abbreviation: 'IIT Bombay',
    name: 'Indian Institute of Technology Bombay',
    location: 'Mumbai, India',
    country: 'India',
    description: 'IIT Bombay is one of India\'s leading research and engineering universities, known for its innovation hub, entrepreneurship, and technical breakthroughs.',
    est: '1958',
    system: 'cbse-ugc-india',
    website: 'https://www.iitb.ac.in'
  },
  {
    slug: 'vit-cgpa-calculator',
    abbreviation: 'VIT',
    name: 'Vellore Institute of Technology',
    location: 'Vellore, India',
    country: 'India',
    description: 'VIT is a highly ranked private research university in India, popular for its flexible credit system, diverse student body, and modern infrastructure.',
    est: '1984',
    system: 'cbse-ugc-india',
    website: 'https://vit.ac.in'
  },
  {
    slug: 'srm-cgpa-calculator',
    abbreviation: 'SRM',
    name: 'SRM Institute of Science and Technology',
    location: 'Chennai, India',
    country: 'India',
    description: 'SRM Institute is a prominent private higher education institute in India, offering state-of-the-art engineering, medical, and management courses.',
    est: '1985',
    system: 'cbse-ugc-india',
    website: 'https://www.srmist.edu.in'
  },
  {
    slug: 'mumbai-university-cgpa-calculator',
    abbreviation: 'Mumbai University',
    name: 'University of Mumbai',
    location: 'Mumbai, India',
    country: 'India',
    description: 'University of Mumbai is one of the oldest and largest public state universities in India, offering diverse academic streams and professional degrees.',
    est: '1857',
    system: 'cbse-ugc-india',
    website: 'https://mu.ac.in'
  },
  {
    slug: 'iet-davv-gpa-calculator',
    abbreviation: 'IET DAVV',
    name: 'Institute of Engineering & Technology, DAVV',
    location: 'Indore, Madhya Pradesh, India',
    country: 'India',
    description: 'IET DAVV is a premier engineering college in Indore, affiliated with Devi Ahilya Vishwavidyalaya (DAVV), renowned for technical education and robust placements.',
    est: '1996',
    system: 'cbse-ugc-india',
    website: 'https://www.ietdavv.edu.in'
  },
  {
    slug: 'rgpv-cgpa-calculator',
    abbreviation: 'RGPV',
    name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya',
    location: 'Bhopal, Madhya Pradesh, India',
    country: 'India',
    description: 'RGPV is the state technological university of Madhya Pradesh, coordinating and regulating technical education across hundreds of affiliated engineering and pharmacy colleges.',
    est: '1998',
    system: 'rgpv',
    website: 'https://www.rgpv.ac.in'
  },
  {
    slug: 'sgsits-cgpa-calculator',
    abbreviation: 'SGSITS',
    name: 'Shri Govindram Seksaria Institute of Technology and Science',
    location: 'Indore, Madhya Pradesh, India',
    country: 'India',
    description: 'SGSITS Indore is a premier autonomous engineering college in MP, established in 1952, highly recognized for its academic standards, research, and excellent alumni network.',
    est: '1952',
    system: 'rgpv',
    website: 'https://www.sgsits.ac.in'
  },
  {
    slug: 'manit-cgpa-calculator',
    abbreviation: 'MANIT',
    name: 'Maulana Azad National Institute of Technology',
    location: 'Bhopal, Madhya Pradesh, India',
    country: 'India',
    description: 'MANIT Bhopal (NIT Bhopal) is a premier technological institute of national importance, offering top-tier engineering education and excellent research opportunities.',
    est: '1960',
    system: 'cbse-ugc-india',
    website: 'https://www.manit.ac.in'
  },
  {
    slug: 'dtu-cgpa-calculator',
    abbreviation: 'DTU',
    name: 'Delhi Technological University',
    location: 'New Delhi, India',
    country: 'India',
    description: 'Delhi Technological University (formerly Delhi College of Engineering) is a premier collegiate public university, highly ranked for engineering and computer science programs.',
    est: '1941',
    system: 'cbse-ugc-india',
    website: 'https://www.dtu.ac.in'
  },
  {
    slug: 'manipal-cgpa-calculator',
    abbreviation: 'MAHE',
    name: 'Manipal Academy of Higher Education',
    location: 'Manipal, Karnataka, India',
    country: 'India',
    description: 'MAHE Manipal is a leading private research university of eminence, offering world-class education in engineering, medicine, sciences, and humanities.',
    est: '1953',
    system: 'cbse-ugc-india',
    website: 'https://manipal.edu'
  },
  {
    slug: 'jadavpur-university-cgpa-calculator',
    abbreviation: 'JU India',
    name: 'Jadavpur University',
    location: 'Kolkata, West Bengal, India',
    country: 'India',
    description: 'Jadavpur University is a premier public state research university in Kolkata, famous for its rigorous engineering courses and academic heritage.',
    est: '1955',
    system: 'cbse-ugc-india',
    website: 'http://www.jaduniv.edu.in'
  },
  {
    slug: 'bits-pilani-gpa-calculator',
    abbreviation: 'BITS Pilani',
    name: 'Birla Institute of Technology and Science, Pilani',
    location: 'Pilani, Rajasthan, India',
    country: 'India',
    description: 'BITS Pilani is one of India\'s top private science and engineering institutes, recognized as an Institute of Eminence with a strong culture of research and start-ups.',
    est: '1964',
    system: 'cbse-ugc-india',
    website: 'https://www.bits-pilani.ac.in'
  },
  {
    slug: 'aktu-cgpa-calculator',
    abbreviation: 'AKTU',
    name: 'Dr. A.P.J. Abdul Kalam Technical University',
    location: 'Lucknow, Uttar Pradesh, India',
    country: 'India',
    description: 'AKTU is a public state technological university in UP, affiliating numerous engineering, architecture, management, and pharmacy institutions across the state.',
    est: '2000',
    system: 'cbse-ugc-india',
    website: 'https://aktu.ac.in'
  },
  {
    slug: 'sppu-cgpa-calculator',
    abbreviation: 'SPPU',
    name: 'Savitribai Phule Pune University',
    location: 'Pune, Maharashtra, India',
    country: 'India',
    description: 'SPPU (formerly University of Pune) is a premier state research university in Maharashtra, often referred to as the \'Oxford of the East\' for its academic heritage.',
    est: '1949',
    system: 'cbse-ugc-india',
    website: 'http://www.unipune.ac.in'
  },
  {
    slug: 'lpu-cgpa-calculator',
    abbreviation: 'LPU',
    name: 'Lovely Professional University',
    location: 'Phagwara, Punjab, India',
    country: 'India',
    description: 'LPU is a giant private university in Punjab, India, hosting students from all over the country and internationally with state-of-the-art modern infrastructure.',
    est: '2005',
    system: 'cbse-ugc-india',
    website: 'https://www.lpu.in'
  },
  {
    slug: 'amity-university-cgpa-calculator',
    abbreviation: 'Amity',
    name: 'Amity University',
    location: 'Noida, Uttar Pradesh, India',
    country: 'India',
    description: 'Amity University is a leading private research university system in India with campuses across Noida, Gurugram, Jaipur, and multiple international locations.',
    est: '2005',
    system: 'cbse-ugc-india',
    website: 'https://www.amity.edu'
  },
  {
    slug: 'anna-university-cgpa-calculator',
    abbreviation: 'Anna University',
    name: 'Anna University',
    location: 'Chennai, India',
    country: 'India',
    description: 'Anna University is a leading public state university in Tamil Nadu, India, coordinating technical and engineering education across the state.',
    est: '1978',
    system: 'cbse-ugc-india',
    website: 'https://www.annauniv.edu'
  },
  {
    slug: 'ktu-cgpa-calculator',
    abbreviation: 'KTU',
    name: 'APJ Abdul Kalam Technological University',
    location: 'Trivandrum, Kerala, India',
    country: 'India',
    description: 'KTU is a state technological university in Kerala, coordinating engineering colleges, technical education, and curriculum development.',
    est: '2014',
    system: 'cbse-ugc-india',
    website: 'https://ktu.edu.in'
  },
  {
    slug: 'delhi-university-cgpa-calculator',
    abbreviation: 'DU India',
    name: 'University of Delhi',
    location: 'New Delhi, India',
    country: 'India',
    description: 'University of Delhi is a premier collegiate public central university in India, famous for high academic standards and rich student culture.',
    est: '1922',
    system: 'cbse-ugc-india',
    website: 'http://www.du.ac.in'
  },
  {
    slug: 'vtu-cgpa-calculator',
    abbreviation: 'VTU',
    name: 'Visvesvaraya Technological University',
    location: 'Belagavi, Karnataka, India',
    country: 'India',
    description: 'VTU is one of the largest technological universities in India, affiliating hundreds of engineering colleges across Karnataka.',
    est: '1998',
    system: 'cbse-ugc-india',
    website: 'https://vtu.ac.in'
  },
  {
    slug: 'jntuh-cgpa-calculator',
    abbreviation: 'JNTUH',
    name: 'Jawaharlal Nehru Technological University Hyderabad',
    location: 'Hyderabad, Telangana, India',
    country: 'India',
    description: 'JNTUH is a premier engineering university in Telangana, coordinating technological education, research, and affiliated colleges.',
    est: '1972',
    system: 'cbse-ugc-india',
    website: 'https://jntuh.ac.in'
  },
  {
    slug: 'gtu-cgpa-calculator',
    abbreviation: 'GTU',
    name: 'Gujarat Technological University',
    location: 'Ahmedabad, Gujarat, India',
    country: 'India',
    description: 'GTU is a statewide public state technological university affiliating technical colleges across Gujarat.',
    est: '2007',
    system: 'cbse-ugc-india',
    website: 'https://www.gtu.ac.in'
  },
  {
    slug: 'rtu-cgpa-calculator',
    abbreviation: 'RTU',
    name: 'Rajasthan Technical University',
    location: 'Kota, Rajasthan, India',
    country: 'India',
    description: 'RTU focuses on enhancing technical education across Rajasthan by affiliating engineering, architecture, and management colleges.',
    est: '2006',
    system: 'cbse-ugc-india',
    website: 'https://www.rtu.ac.in'
  },
  {
    slug: 'calcutta-university-cgpa-calculator',
    abbreviation: 'Calcutta University',
    name: 'University of Calcutta',
    location: 'Kolkata, West Bengal, India',
    country: 'India',
    description: 'The University of Calcutta is a prestigious public state university, recognized as a five-star university in West Bengal.',
    est: '1857',
    system: 'cbse-ugc-india',
    website: 'https://www.caluniv.ac.in'
  },
  {
    slug: 'madras-university-cgpa-calculator',
    abbreviation: 'Madras University',
    name: 'University of Madras',
    location: 'Chennai, Tamil Nadu, India',
    country: 'India',
    description: 'University of Madras is one of the oldest collegiate public state universities in India, offering dynamic academic pathways.',
    est: '1857',
    system: 'cbse-ugc-india',
    website: 'https://www.unom.ac.in'
  },
  {
    slug: 'osmania-university-cgpa-calculator',
    abbreviation: 'Osmania University',
    name: 'Osmania University',
    location: 'Hyderabad, Telangana, India',
    country: 'India',
    description: 'Osmania University is a historic public state university in Hyderabad, offering rich courses in sciences, humanities, and engineering.',
    est: '1918',
    system: 'cbse-ugc-india',
    website: 'https://www.osmania.ac.in'
  },
  {
    slug: 'andhra-university-cgpa-calculator',
    abbreviation: 'Andhra University',
    name: 'Andhra University',
    location: 'Visakhapatnam, Andhra Pradesh, India',
    country: 'India',
    description: 'Andhra University is a highly ranked public state university, recognized for engineering, pharmaceutical, and scientific research.',
    est: '1926',
    system: 'cbse-ugc-india',
    website: 'https://www.andhrauniversity.edu.in'
  },
  {
    slug: 'panjab-university-cgpa-calculator',
    abbreviation: 'Panjab University',
    name: 'Panjab University',
    location: 'Chandigarh, India',
    country: 'India',
    description: 'Panjab University is a historic central-state collaborative university, popular for sciences, law, and engineering streams.',
    est: '1882',
    system: 'cbse-ugc-india',
    website: 'https://puchd.ac.in'
  },
  {
    slug: 'gndu-cgpa-calculator',
    abbreviation: 'GNDU',
    name: 'Guru Nanak Dev University',
    location: 'Amritsar, Punjab, India',
    country: 'India',
    description: 'GNDU is a prominent public state university in Punjab, recognized for scientific research and sports achievements.',
    est: '1969',
    system: 'cbse-ugc-india',
    website: 'http://www.gndu.ac.in'
  },
  {
    slug: 'csjmu-cgpa-calculator',
    abbreviation: 'CSJMU',
    name: 'Chhatrapati Shahu Ji Maharaj University',
    location: 'Kanpur, Uttar Pradesh, India',
    country: 'India',
    description: 'CSJMU (formerly Kanpur University) affiliates hundreds of colleges, serving higher education needs across urban and rural UP.',
    est: '1966',
    system: 'cbse-ugc-india',
    website: 'https://kanpuruniversity.org'
  },
  {
    slug: 'bput-cgpa-calculator',
    abbreviation: 'BPUT',
    name: 'Biju Patnaik University of Technology',
    location: 'Rourkela, Odisha, India',
    country: 'India',
    description: 'BPUT is the state technological university of Odisha, coordinating engineering, pharmacy, and management curricula.',
    est: '2002',
    system: 'cbse-ugc-india',
    website: 'https://www.bput.ac.in'
  },
  {
    slug: 'calicut-university-cgpa-calculator',
    abbreviation: 'Calicut University',
    name: 'University of Calicut',
    location: 'Malappuram, Kerala, India',
    country: 'India',
    description: 'University of Calicut is the largest public state university in Kerala, serving educational hubs in northern Kerala.',
    est: '1968',
    system: 'cbse-ugc-india',
    website: 'https://uoc.ac.in'
  },
  {
    slug: 'kurukshetra-university-cgpa-calculator',
    abbreviation: 'KUK',
    name: 'Kurukshetra University',
    location: 'Kurukshetra, Haryana, India',
    country: 'India',
    description: 'Kurukshetra University is a premier institution of higher learning in Haryana, recognized for sports and humanities excellence.',
    est: '1956',
    system: 'cbse-ugc-india',
    website: 'https://www.kuk.ac.in'
  },
  {
    slug: 'amu-cgpa-calculator',
    abbreviation: 'AMU',
    name: 'Aligarh Muslim University',
    location: 'Aligarh, Uttar Pradesh, India',
    country: 'India',
    description: 'Aligarh Muslim University is a premier public central university in India, originally established by Sir Syed Ahmad Khan.',
    est: '1875',
    system: 'cbse-ugc-india',
    website: 'https://www.amu.ac.in'
  },
  {
    slug: 'iit-kharagpur-gpa-calculator',
    abbreviation: 'IIT Kharagpur',
    name: 'Indian Institute of Technology Kharagpur',
    location: 'Kharagpur, West Bengal, India',
    country: 'India',
    description: 'IIT Kharagpur is the oldest of the Indian Institutes of Technology, established to train top-tier scientific and engineering talent.',
    est: '1951',
    system: 'cbse-ugc-india',
    website: 'https://www.iitkgp.ac.in'
  },
  {
    slug: 'iit-madras-gpa-calculator',
    abbreviation: 'IIT Madras',
    name: 'Indian Institute of Technology Madras',
    location: 'Chennai, Tamil Nadu, India',
    country: 'India',
    description: 'IIT Madras is a highly ranked public technical and research university in Tamil Nadu, recognized as an Institute of Eminence.',
    est: '1959',
    system: 'cbse-ugc-india',
    website: 'https://www.iitm.ac.in'
  },
  {
    slug: 'iit-roorkee-gpa-calculator',
    abbreviation: 'IIT Roorkee',
    name: 'Indian Institute of Technology Roorkee',
    location: 'Roorkee, Uttarakhand, India',
    country: 'India',
    description: 'IIT Roorkee is a premier engineering university, originally founded as the Thomason College of Civil Engineering (oldest in Asia).',
    est: '1847',
    system: 'cbse-ugc-india',
    website: 'https://www.iitr.ac.in'
  },
  {
    slug: 'jnu-cgpa-calculator',
    abbreviation: 'JNU',
    name: 'Jawaharlal Nehru University',
    location: 'New Delhi, India',
    country: 'India',
    description: 'Jawaharlal Nehru University is a highly ranked public central university, renowned for humanities, social sciences, and research.',
    est: '1969',
    system: 'cbse-ugc-india',
    website: 'https://www.jnu.ac.in'
  },
  {
    slug: 'christ-university-cgpa-calculator',
    abbreviation: 'Christ University',
    name: 'Christ (Deemed to be University)',
    location: 'Bengaluru, Karnataka, India',
    country: 'India',
    description: 'Christ University is a highly popular private deemed-to-be university, recognized for business administration, humanities, and social sciences.',
    est: '1969',
    system: 'cbse-ugc-india',
    website: 'https://christuniversity.in'
  },
  {
    slug: 'ggsipu-cgpa-calculator',
    abbreviation: 'GGSIPU',
    name: 'Guru Gobind Singh Indraprastha University',
    location: 'New Delhi, India',
    country: 'India',
    description: 'GGSIPU is a public state university in Delhi, affiliating numerous professional colleges across Delhi-NCR.',
    est: '1998',
    system: 'cbse-ugc-india',
    website: 'http://www.ipu.ac.in'
  },
  {
    slug: 'thapar-university-cgpa-calculator',
    abbreviation: 'Thapar University',
    name: 'Thapar Institute of Engineering and Technology',
    location: 'Patiala, Punjab, India',
    country: 'India',
    description: 'Thapar University is a premier private deemed-to-be engineering university, recognized for its industry partnerships and research.',
    est: '1956',
    system: 'cbse-ugc-india',
    website: 'https://www.thapar.edu'
  },
  {
    slug: 'nmims-cgpa-calculator',
    abbreviation: 'NMIMS',
    name: 'Narsee Monjee Institute of Management Studies',
    location: 'Mumbai, Maharashtra, India',
    country: 'India',
    description: 'SVKM\'s NMIMS is a highly ranked deemed-to-be university, renowned for management studies, commerce, and engineering.',
    est: '1981',
    system: 'cbse-ugc-india',
    website: 'https://www.nmims.edu'
  },
  {
    slug: 'tiss-cgpa-calculator',
    abbreviation: 'TISS',
    name: 'Tata Institute of Social Sciences',
    location: 'Mumbai, Maharashtra, India',
    country: 'India',
    description: 'TISS is a premier public research university, globally recognized for its programs in social work, human resources, and social sciences.',
    est: '1936',
    system: 'cbse-ugc-india',
    website: 'https://www.tiss.edu'
  },
  {
    slug: 'ashoka-university-cgpa-calculator',
    abbreviation: 'Ashoka',
    name: 'Ashoka University',
    location: 'Sonepat, Haryana, India',
    country: 'India',
    description: 'Ashoka University is a premier private liberal arts and sciences university, pioneering interdisciplinary higher education.',
    est: '2014',
    system: 'cbse-ugc-india',
    website: 'https://www.ashoka.edu.in'
  },
  {
    slug: 'cusat-cgpa-calculator',
    abbreviation: 'CUSAT',
    name: 'Cochin University of Science and Technology',
    location: 'Kochi, Kerala, India',
    country: 'India',
    description: 'CUSAT is a premier public state scientific and technological university in Kerala, famous for marine science and engineering.',
    est: '1971',
    system: 'cbse-ugc-india',
    website: 'https://cusat.ac.in'
  },
  {
    slug: 'snu-cgpa-calculator',
    abbreviation: 'Shiv Nadar',
    name: 'Shiv Nadar University',
    location: 'Greater Noida, Uttar Pradesh, India',
    country: 'India',
    description: 'Shiv Nadar University is a highly ranked private research-focused multidisciplinary university in Uttar Pradesh.',
    est: '2011',
    system: 'cbse-ugc-india',
    website: 'https://snu.edu.in'
  },
  {
    slug: 'sastra-cgpa-calculator',
    abbreviation: 'SASTRA',
    name: 'SASTRA (Deemed to be University)',
    location: 'Thanjavur, Tamil Nadu, India',
    country: 'India',
    description: 'SASTRA University is a prominent deemed-to-be university in Tamil Nadu, highly ranked for engineering, sciences, and law.',
    est: '1984',
    system: 'cbse-ugc-india',
    website: 'https://www.sastra.edu'
  },
  {
    slug: 'sathyabama-cgpa-calculator',
    abbreviation: 'Sathyabama',
    name: 'Sathyabama Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu, India',
    country: 'India',
    description: 'Sathyabama is a premier deemed-to-be university, recognized for research in aerospace, biotechnology, and computer engineering.',
    est: '1987',
    system: 'cbse-ugc-india',
    website: 'https://www.sathyabama.ac.in'
  },
  // United States (Popular)
  {
    slug: 'harvard-gpa-calculator',
    abbreviation: 'Harvard',
    name: 'Harvard University',
    location: 'Cambridge, MA, United States',
    country: 'United States',
    description: 'Harvard is an Ivy League research university in Massachusetts, the oldest higher education institution in the United States, globally renowned.',
    est: '1636',
    system: 'us-4-0',
    website: 'https://www.harvard.edu'
  },
  {
    slug: 'stanford-gpa-calculator',
    abbreviation: 'Stanford',
    name: 'Stanford University',
    location: 'Stanford, CA, United States',
    country: 'United States',
    description: 'Stanford is a world-renowned research university near Silicon Valley, known for entrepreneurship, scientific breakthroughs, and selective admissions.',
    est: '1891',
    system: 'us-4-0',
    website: 'https://www.stanford.edu'
  },
  {
    slug: 'mit-gpa-calculator',
    abbreviation: 'MIT',
    name: 'Massachusetts Institute of Technology',
    location: 'Cambridge, MA, United States',
    country: 'United States',
    description: 'MIT is a world-class technological research university in Massachusetts, renowned for pioneering research in AI, computer science, and engineering.',
    est: '1861',
    system: 'five-point',
    website: 'https://www.mit.edu'
  },
  {
    slug: 'berkeley-gpa-calculator',
    abbreviation: 'UC Berkeley',
    name: 'University of California, Berkeley',
    location: 'Berkeley, CA, United States',
    country: 'United States',
    description: 'UC Berkeley is a premier public research university in California, globally leading in sciences, engineering, and humanities.',
    est: '1868',
    system: 'us-4-0',
    website: 'https://www.berkeley.edu'
  },
  {
    slug: 'caltech-gpa-calculator',
    abbreviation: 'Caltech',
    name: 'California Institute of Technology',
    location: 'Pasadena, CA, United States',
    country: 'United States',
    description: 'Caltech is a world-renowned science and engineering institute in California, managing NASA\'s Jet Propulsion Laboratory.',
    est: '1891',
    system: 'us-4-0',
    website: 'https://www.caltech.edu'
  },
  {
    slug: 'columbia-gpa-calculator',
    abbreviation: 'Columbia',
    name: 'Columbia University',
    location: 'New York, NY, United States',
    country: 'United States',
    description: 'Columbia is a prestigious Ivy League university in New York City, recognized for its historic core curriculum and research excellence.',
    est: '1754',
    system: 'us-4-0',
    website: 'https://www.columbia.edu'
  },
  {
    slug: 'yale-gpa-calculator',
    abbreviation: 'Yale',
    name: 'Yale University',
    location: 'New Haven, CT, United States',
    country: 'United States',
    description: 'Yale is a leading Ivy League university in Connecticut, known for its residential college system, arts, and prestigious humanities programs.',
    est: '1701',
    system: 'us-4-0',
    website: 'https://www.yale.edu'
  },

  // United Kingdom (Popular)
  {
    slug: 'oxford-gpa-calculator',
    abbreviation: 'Oxford',
    name: 'University of Oxford',
    location: 'Oxford, United Kingdom',
    country: 'United Kingdom',
    description: 'Oxford is the oldest university in the English-speaking world, recognized for academic prestige, tutorials, and historic research.',
    est: '1096',
    system: 'uk-honours',
    website: 'https://www.ox.ac.uk'
  },
  {
    slug: 'cambridge-gpa-calculator',
    abbreviation: 'Cambridge',
    name: 'University of Cambridge',
    location: 'Cambridge, United Kingdom',
    country: 'United Kingdom',
    description: 'Cambridge is the second-oldest university in the English-speaking world, offering historic academic excellence and collegiate learning.',
    est: '1209',
    system: 'uk-honours',
    website: 'https://www.cam.ac.uk'
  },
  {
    slug: 'imperial-gpa-calculator',
    abbreviation: 'Imperial',
    name: 'Imperial College London',
    location: 'London, United Kingdom',
    country: 'United Kingdom',
    description: 'Imperial College London is a world top-ten university specializing in science, engineering, medicine, and business.',
    est: '1907',
    system: 'uk-honours',
    website: 'https://www.imperial.ac.uk'
  },
  {
    slug: 'ucl-gpa-calculator',
    abbreviation: 'UCL',
    name: 'University College London',
    location: 'London, United Kingdom',
    country: 'United Kingdom',
    description: 'UCL is a premier public research university in London, recognized for its global impact, diverse streams, and history of innovation.',
    est: '1826',
    system: 'uk-honours',
    website: 'https://www.ucl.ac.uk'
  },

  // Canada (Popular)
  {
    slug: 'toronto-gpa-calculator',
    abbreviation: 'U of T',
    name: 'University of Toronto',
    location: 'Toronto, Canada',
    country: 'Canada',
    description: 'The University of Toronto is a leading public research university in Canada, renowned for research in medicine, engineering, and artificial intelligence.',
    est: '1827',
    system: 'us-4-0',
    website: 'https://www.utoronto.ca'
  },
  {
    slug: 'ubc-gpa-calculator',
    abbreviation: 'UBC',
    name: 'University of British Columbia',
    location: 'Vancouver, Canada',
    country: 'Canada',
    description: 'UBC is a top public research university in British Columbia, Canada, famous for its scenic coast campus and high academic ranking.',
    est: '1908',
    system: 'can-4-33',
    website: 'https://www.ubc.ca'
  },
  {
    slug: 'mcgill-gpa-calculator',
    abbreviation: 'McGill',
    name: 'McGill University',
    location: 'Montreal, Quebec, Canada',
    country: 'Canada',
    description: 'McGill is a leading public research university in Montreal, Canada, known for medical sciences, humanities, and high entry requirements.',
    est: '1821',
    system: 'us-4-0',
    website: 'https://www.mcgill.ca'
  },
  {
    slug: 'waterloo-gpa-calculator',
    abbreviation: 'Waterloo',
    name: 'University of Waterloo',
    location: 'Waterloo, Ontario, Canada',
    country: 'Canada',
    description: 'Waterloo is a top Canadian technological university, globally recognized for its co-op education program, mathematics, and engineering.',
    est: '1957',
    system: 'can-4-33',
    website: 'https://uwaterloo.ca'
  },

  // Bangladesh
  {
    slug: 'du-cgpa-calculator',
    abbreviation: 'DU',
    name: 'University of Dhaka',
    location: 'Dhaka, Bangladesh',
    country: 'Bangladesh',
    description: 'The University of Dhaka, established in 1921, is the oldest and most prestigious public university in Bangladesh, famous for its contributions to science and arts.',
    est: '1921',
    system: 'us-4-0',
    website: 'https://www.du.ac.bd'
  },
  {
    slug: 'bracu-cgpa-calculator',
    abbreviation: 'BRACU',
    name: 'BRAC University',
    location: 'Dhaka, Bangladesh',
    country: 'Bangladesh',
    description: 'BRAC University is a leading private university in Bangladesh, known for its high-quality education, modern campus, and focus on sustainable development.',
    est: '2001',
    system: 'us-4-0',
    website: 'https://www.bracu.ac.bd'
  },
  {
    slug: 'nsu-cgpa-calculator',
    abbreviation: 'NSU',
    name: 'North South University',
    location: 'Dhaka, Bangladesh',
    country: 'Bangladesh',
    description: 'North South University (NSU) is the first private university in Bangladesh, established in 1992, widely recognized for its business and computer science schools.',
    est: '1992',
    system: 'us-4-0',
    website: 'http://www.northsouth.edu'
  },
  {
    slug: 'buet-cgpa-calculator',
    abbreviation: 'BUET',
    name: 'Bangladesh University of Engineering and Technology',
    location: 'Dhaka, Bangladesh',
    country: 'Bangladesh',
    description: 'BUET is the premier public engineering university in Bangladesh, established in 1962, producing top engineering talent globally through highly competitive programs.',
    est: '1962',
    system: 'us-4-0',
    website: 'https://www.buet.ac.bd'
  },
  {
    slug: 'ruet-cgpa-calculator',
    abbreviation: 'RUET',
    name: 'Rajshahi University of Engineering & Technology',
    location: 'Rajshahi, Bangladesh',
    country: 'Bangladesh',
    description: 'RUET is a leading public engineering university in Rajshahi, Bangladesh, offering undergraduate and graduate programs across engineering, planning, and sciences.',
    est: '1964',
    system: 'us-4-0',
    website: 'http://www.ruet.ac.bd'
  },
  {
    slug: 'kuet-cgpa-calculator',
    abbreviation: 'KUET',
    name: 'Khulna University of Engineering & Technology',
    location: 'Khulna, Bangladesh',
    country: 'Bangladesh',
    description: 'KUET is a public engineering university in Khulna, Bangladesh, offering programs in engineering, computer science, and technology with a strong focus on research.',
    est: '1974',
    system: 'us-4-0',
    website: 'http://www.kuet.ac.bd'
  },
  {
    slug: 'cuet-cgpa-calculator',
    abbreviation: 'CUET',
    name: 'Chittagong University of Engineering & Technology',
    location: 'Chittagong, Bangladesh',
    country: 'Bangladesh',
    description: 'CUET is a prominent public engineering university in Chittagong, Bangladesh, known for engineering research, computing facilities, and academic excellence.',
    est: '1968',
    system: 'us-4-0',
    website: 'https://www.cuet.ac.bd'
  },
  {
    slug: 'sust-cgpa-calculator',
    abbreviation: 'SUST',
    name: 'Shahjalal University of Science and Technology',
    location: 'Sylhet, Bangladesh',
    country: 'Bangladesh',
    description: 'SUST is a pioneering public research university in Sylhet, Bangladesh, renowned for its computer science programs, scientific research, and scenic campus.',
    est: '1986',
    system: 'us-4-0',
    website: 'https://www.sust.edu'
  },
  {
    slug: 'iut-cgpa-calculator',
    abbreviation: 'IUT',
    name: 'Islamic University of Technology',
    location: 'Gazipur, Bangladesh',
    country: 'Bangladesh',
    description: 'IUT is an international university located in Bangladesh, run by the Organization of Islamic Cooperation (OIC), offering top-tier engineering programs.',
    est: '1978',
    system: 'us-4-0',
    website: 'https://www.iutoic-dhaka.edu'
  },
  {
    slug: 'ju-cgpa-calculator',
    abbreviation: 'JU',
    name: 'Jahangirnagar University',
    location: 'Savar, Dhaka, Bangladesh',
    country: 'Bangladesh',
    description: 'Jahangirnagar University is a premier public university in Bangladesh, famous for its scenic beauty, migratory birds, and research in sciences and arts.',
    est: '1970',
    system: 'us-4-0',
    website: 'https://ju.ac.bd'
  },
  {
    slug: 'ru-cgpa-calculator',
    abbreviation: 'RU',
    name: 'University of Rajshahi',
    location: 'Rajshahi, Bangladesh',
    country: 'Bangladesh',
    description: 'University of Rajshahi is one of the largest and oldest public research universities in Bangladesh, boasting a beautiful campus and rich history.',
    est: '1953',
    system: 'us-4-0',
    website: 'http://www.ru.ac.bd'
  },
  {
    slug: 'cu-cgpa-calculator',
    abbreviation: 'CU',
    name: 'University of Chittagong',
    location: 'Chittagong, Bangladesh',
    country: 'Bangladesh',
    description: 'University of Chittagong is a leading public research university located in the hilly areas of Chittagong, offering diverse academic courses.',
    est: '1966',
    system: 'us-4-0',
    website: 'https://cu.ac.bd'
  },

  // Pakistan
  {
    slug: 'nust-cgpa-calculator',
    abbreviation: 'NUST',
    name: 'National University of Sciences and Technology',
    location: 'Islamabad, Pakistan',
    country: 'Pakistan',
    description: 'NUST is a leading public research university in Pakistan, renowned for its engineering, computer science, and business schools.',
    est: '1991',
    system: 'us-4-0',
    website: 'https://nust.edu.pk'
  },
  {
    slug: 'lums-gpa-calculator',
    abbreviation: 'LUMS',
    name: 'Lahore University of Management Sciences',
    location: 'Lahore, Pakistan',
    country: 'Pakistan',
    description: 'LUMS is a top-ranked private research university in Lahore, Pakistan, known for business, humanities, law, and engineering schools.',
    est: '1984',
    system: 'us-4-0',
    website: 'https://lums.edu.pk'
  },
  {
    slug: 'comsats-cgpa-calculator',
    abbreviation: 'COMSATS',
    name: 'COMSATS University Islamabad',
    location: 'Islamabad, Pakistan',
    country: 'Pakistan',
    description: 'COMSATS is a prominent public research university in Pakistan, highly specialized in information technology, computer science, and engineering.',
    est: '1998',
    system: 'us-4-0',
    website: 'https://www.comsats.edu.pk'
  },
  {
    slug: 'fast-cgpa-calculator',
    abbreviation: 'FAST',
    name: 'National University of Computer and Emerging Sciences',
    location: 'Islamabad, Pakistan',
    country: 'Pakistan',
    description: 'FAST-NUCES is a leading multi-campus private university in Pakistan, widely regarded as the top national institution for computer science education.',
    est: '2000',
    system: 'us-4-0',
    website: 'http://nu.edu.pk'
  },
  {
    slug: 'uet-cgpa-calculator',
    abbreviation: 'UET Lahore',
    name: 'University of Engineering and Technology, Lahore',
    location: 'Lahore, Pakistan',
    country: 'Pakistan',
    description: 'UET Lahore is one of the oldest and most prestigious engineering universities in Pakistan, known for producing top class engineering graduates.',
    est: '1921',
    system: 'us-4-0',
    website: 'https://uet.edu.pk'
  },
  // Australia
  {
    slug: 'melbourne-gpa-calculator',
    abbreviation: 'UniMelb',
    name: 'University of Melbourne',
    location: 'Melbourne, Victoria, Australia',
    country: 'Australia',
    description: 'The University of Melbourne is a public research university in Melbourne, Australia, consistently ranked among the top universities globally.',
    est: '1853',
    system: 'aus-7-0',
    website: 'https://www.unimelb.edu.au'
  },
  {
    slug: 'anu-gpa-calculator',
    abbreviation: 'ANU',
    name: 'Australian National University',
    location: 'Canberra, ACT, Australia',
    country: 'Australia',
    description: 'ANU is a celebrated national research university in Canberra, Australia, recognized for outstanding arts, sciences, and international policy programs.',
    est: '1946',
    system: 'aus-7-0',
    website: 'https://www.anu.edu.au'
  },
  {
    slug: 'sydney-gpa-calculator',
    abbreviation: 'USyd',
    name: 'University of Sydney',
    location: 'Sydney, New South Wales, Australia',
    country: 'Australia',
    description: 'The University of Sydney is one of Australia\'s leading sandstone universities, offering diverse undergraduate and postgraduate programs.',
    est: '1850',
    system: 'aus-7-0',
    website: 'https://www.sydney.edu.au'
  },
  // Singapore
  {
    slug: 'nus-gpa-calculator',
    abbreviation: 'NUS',
    name: 'National University of Singapore',
    location: 'Singapore',
    country: 'Singapore',
    description: 'NUS is a top-ranked global university centered in Asia, offering a global approach to education and research with a focus on Asian perspectives.',
    est: '1905',
    system: 'sg-5-0',
    website: 'https://nus.edu.sg'
  },
  {
    slug: 'ntu-gpa-calculator',
    abbreviation: 'NTU',
    name: 'Nanyang Technological University',
    location: 'Singapore',
    country: 'Singapore',
    description: 'NTU Singapore is a research-intensive public university, particularly renowned for engineering, science, business, and humanities schools.',
    est: '1981',
    system: 'sg-5-0',
    website: 'https://www.ntu.edu.sg'
  },
  // Germany
  {
    slug: 'tum-gpa-calculator',
    abbreviation: 'TUM',
    name: 'Technical University of Munich',
    location: 'Munich, Bavaria, Germany',
    country: 'Germany',
    description: 'TUM is one of Europe\'s top universities, highly specialized in engineering, technology, medicine, and applied natural sciences.',
    est: '1868',
    system: 'ects',
    website: 'https://www.tum.de'
  },
  // Malaysia
  {
    slug: 'um-gpa-calculator',
    abbreviation: 'UM',
    name: 'Universiti Malaya',
    location: 'Kuala Lumpur, Malaysia',
    country: 'Malaysia',
    description: 'Universiti Malaya is the oldest and highest-ranking public research university in Malaysia, located in Kuala Lumpur.',
    est: '1905',
    system: 'my-4-0',
    website: 'https://www.um.edu.my'
  },
  {
    slug: 'upm-gpa-calculator',
    abbreviation: 'UPM',
    name: 'Universiti Putra Malaysia',
    location: 'Serdang, Selangor, Malaysia',
    country: 'Malaysia',
    description: 'UPM is a leading public research university in Malaysia, globally recognized for agricultural sciences, forestry, and biotechnology.',
    est: '1971',
    system: 'my-4-0',
    website: 'https://www.upm.edu.my'
  },
  // New Zealand
  {
    slug: 'auckland-gpa-calculator',
    abbreviation: 'Auckland',
    name: 'University of Auckland',
    location: 'Auckland, New Zealand',
    country: 'New Zealand',
    description: 'The University of Auckland is the largest and highest-ranked university in New Zealand, offering standard 9-point grading scale conversions.',
    est: '1883',
    system: 'nz-9-0',
    website: 'https://www.auckland.ac.nz'
  },
  {
    slug: 'otago-gpa-calculator',
    abbreviation: 'Otago',
    name: 'University of Otago',
    location: 'Dunedin, Otago, New Zealand',
    country: 'New Zealand',
    description: 'The University of Otago is New Zealand\'s oldest university, famous for outstanding health sciences, research, and collegiate life.',
    est: '1869',
    system: 'nz-9-0',
    website: 'https://www.otago.ac.nz'
  },
  // Nepal
  {
    slug: 'tribhuvan-gpa-calculator',
    abbreviation: 'TU',
    name: 'Tribhuvan University',
    location: 'Kirtipur, Kathmandu, Nepal',
    country: 'Nepal',
    description: 'Tribhuvan University is the oldest and largest public university in Nepal, coordinating academic programs across hundreds of colleges.',
    est: '1959',
    system: 'my-4-0',
    website: 'https://tribhuvan-university.edu.np'
  },
  {
    slug: 'kathmandu-gpa-calculator',
    abbreviation: 'KU',
    name: 'Kathmandu University',
    location: 'Dhulikhel, Kavre, Nepal',
    country: 'Nepal',
    description: 'Kathmandu University is a leading autonomous public university in Nepal, recognized for high academic standards in engineering, science, and medicine.',
    est: '1991',
    system: 'my-4-0',
    website: 'https://ku.edu.np'
  },
  // Additional High-Demand Indian Universities (GSC Recovery & Top Search Volume)
  {
    slug: 'makaut-cgpa-calculator',
    abbreviation: 'MAKAUT',
    name: 'Maulana Abul Kalam Azad University of Technology (MAKAUT / WBUT)',
    location: 'Kolkata, West Bengal, India',
    country: 'India',
    description: 'MAKAUT (formerly WBUT) is the premier public state technical university of West Bengal, affiliating over 200 engineering, management, and pharmacy colleges.',
    est: '2000',
    system: 'cbse-ugc-india',
    website: 'https://makautwb.ac.in'
  },
  {
    slug: 'mdu-cgpa-calculator',
    abbreviation: 'MDU',
    name: 'Maharshi Dayanand University (MDU Rohtak)',
    location: 'Rohtak, Haryana, India',
    country: 'India',
    description: 'Maharshi Dayanand University (MDU) is a NAAC A+ state university in Rohtak, Haryana, offering undergraduate and postgraduate programs across hundreds of affiliated colleges.',
    est: '1976',
    system: 'cbse-ugc-india',
    website: 'https://mdu.ac.in'
  },
  {
    slug: 'csvtu-cgpa-calculator',
    abbreviation: 'CSVTU',
    name: 'Chhattisgarh Swami Vivekanand Technical University',
    location: 'Bhilai, Chhattisgarh, India',
    country: 'India',
    description: 'CSVTU Bhilai is the state technological university of Chhattisgarh regulating engineering, diploma, pharmacy, and management institutions across the state.',
    est: '2005',
    system: 'cbse-ugc-india',
    website: 'https://csvtu.ac.in'
  },
  {
    slug: 'dbatu-cgpa-calculator',
    abbreviation: 'DBATU',
    name: 'Dr. Babasaheb Ambedkar Technological University',
    location: 'Lonere, Maharashtra, India',
    country: 'India',
    description: 'DBATU Lonere is the statutory state technological university of Maharashtra overseeing engineering, architecture, and pharmacy colleges across the state.',
    est: '1989',
    system: 'cbse-ugc-india',
    website: 'https://dbatu.ac.in'
  },
  {
    slug: 'sgbau-cgpa-calculator',
    abbreviation: 'SGBAU',
    name: 'Sant Gadge Baba Amravati University',
    location: 'Amravati, Maharashtra, India',
    country: 'India',
    description: 'Sant Gadge Baba Amravati University (SGBAU) is a major public state university in Maharashtra serving the Vidarbha region across engineering, arts, science, and commerce.',
    est: '1983',
    system: 'cbse-ugc-india',
    website: 'https://sgbau.ac.in'
  },
  {
    slug: 'ptu-cgpa-calculator',
    abbreviation: 'PTU',
    name: 'I.K. Gujral Punjab Technical University (IKGPTU)',
    location: 'Kapurthala, Punjab, India',
    country: 'India',
    description: 'IKGPTU (formerly PTU Jalandhar) is Punjab\'s flagship state technical university overseeing engineering, management, and pharmacy colleges.',
    est: '1997',
    system: 'cbse-ugc-india',
    website: 'https://ptu.ac.in'
  },
  {
    slug: 'kiit-cgpa-calculator',
    abbreviation: 'KIIT',
    name: 'Kalinga Institute of Industrial Technology (KIIT)',
    location: 'Bhubaneswar, Odisha, India',
    country: 'India',
    description: 'KIIT Deemed to be University is an Institution of Eminence in Bhubaneswar, Odisha, widely recognized for engineering, law, management, and medical programs.',
    est: '1992',
    system: 'cbse-ugc-india',
    website: 'https://kiit.ac.in'
  },
  {
    slug: 'geu-cgpa-calculator',
    abbreviation: 'GEU',
    name: 'Graphic Era Deemed to be University',
    location: 'Dehradun, Uttarakhand, India',
    country: 'India',
    description: 'Graphic Era University (GEU) is a leading private deemed university in Dehradun known for computer science, engineering, and strong campus placements.',
    est: '1993',
    system: 'cbse-ugc-india',
    website: 'https://geu.ac.in'
  },
  {
    slug: 'upes-cgpa-calculator',
    abbreviation: 'UPES',
    name: 'University of Petroleum and Energy Studies (UPES)',
    location: 'Dehradun, Uttarakhand, India',
    country: 'India',
    description: 'UPES Dehradun is a multidisciplinary private university specializing in engineering, energy, law, design, computer science, and business programs.',
    est: '2003',
    system: 'cbse-ugc-india',
    website: 'https://www.upes.ac.in'
  },
  {
    slug: 'smu-cgpa-calculator',
    abbreviation: 'SMU',
    name: 'Sikkim Manipal University',
    location: 'Gangtok, Sikkim, India',
    country: 'India',
    description: 'Sikkim Manipal University (SMU) is a prominent public-private university in Sikkim offering engineering (SMIT), medical sciences, and online degree programs.',
    est: '1995',
    system: 'cbse-ugc-india',
    website: 'https://smu.edu.in'
  },
  {
    slug: 'kl-university-cgpa-calculator',
    abbreviation: 'KL University',
    name: 'Koneru Lakshmaiah Education Foundation (KL University)',
    location: 'Vaddeswaram, Andhra Pradesh, India',
    country: 'India',
    description: 'KL University (KLEF) is a NAAC A++ deemed university near Vijayawada known for engineering, architecture, management, and flexible credit grading.',
    est: '1980',
    system: 'cbse-ugc-india',
    website: 'https://www.kluniversity.in'
  },
  {
    slug: 'nit-trichy-cgpa-calculator',
    abbreviation: 'NIT Trichy',
    name: 'National Institute of Technology Tiruchirappalli',
    location: 'Tiruchirappalli, Tamil Nadu, India',
    country: 'India',
    description: 'NIT Trichy (NITT) is India\'s top-ranked National Institute of Technology and an Institute of National Importance renowned for engineering and architecture.',
    est: '1964',
    system: 'cbse-ugc-india',
    website: 'https://www.nitt.edu'
  },
  {
    slug: 'nit-rourkela-cgpa-calculator',
    abbreviation: 'NIT Rourkela',
    name: 'National Institute of Technology Rourkela',
    location: 'Rourkela, Odisha, India',
    country: 'India',
    description: 'NIT Rourkela (NITRKL) is a premier Institute of National Importance in Odisha offering B.Tech, M.Tech, M.Sc, and doctoral programs on a 10-point CGPA scale.',
    est: '1961',
    system: 'cbse-ugc-india',
    website: 'https://www.nitrkl.ac.in'
  },
  {
    slug: 'nit-warangal-cgpa-calculator',
    abbreviation: 'NIT Warangal',
    name: 'National Institute of Technology Warangal',
    location: 'Warangal, Telangana, India',
    country: 'India',
    description: 'NIT Warangal (NITW) is the first Regional Engineering College established in India and a premier Institute of National Importance for engineering and sciences.',
    est: '1959',
    system: 'cbse-ugc-india',
    website: 'https://www.nitw.ac.in'
  },
  {
    slug: 'nit-surathkal-cgpa-calculator',
    abbreviation: 'NITK Surathkal',
    name: 'National Institute of Technology Karnataka, Surathkal',
    location: 'Mangaluru, Karnataka, India',
    country: 'India',
    description: 'NITK Surathkal is one of India\'s top public technical universities located on the coast of Karnataka, known for rigorous academics and global placements.',
    est: '1960',
    system: 'cbse-ugc-india',
    website: 'https://www.nitk.ac.in'
  },
  {
    slug: 'nit-calicut-cgpa-calculator',
    abbreviation: 'NIT Calicut',
    name: 'National Institute of Technology Calicut',
    location: 'Kozhikode, Kerala, India',
    country: 'India',
    description: 'NIT Calicut (NITC) is a premier Institute of National Importance in Kerala offering undergraduate and postgraduate degrees in engineering and architecture.',
    est: '1961',
    system: 'cbse-ugc-india',
    website: 'https://nitc.ac.in'
  },
  {
    slug: 'iiit-hyderabad-cgpa-calculator',
    abbreviation: 'IIIT Hyderabad',
    name: 'International Institute of Information Technology, Hyderabad',
    location: 'Hyderabad, Telangana, India',
    country: 'India',
    description: 'IIIT Hyderabad (IIITH) is a leading autonomous research university globally acclaimed for computer science, AI, robotics, and electronics engineering.',
    est: '1998',
    system: 'cbse-ugc-india',
    website: 'https://www.iiit.ac.in'
  },
  {
    slug: 'dit-cgpa-calculator',
    abbreviation: 'DIT University',
    name: 'DIT University Dehradun',
    location: 'Dehradun, Uttarakhand, India',
    country: 'India',
    description: 'DIT University is a well-known private university in Dehradun offering engineering, architecture, pharmacy, and management programs.',
    est: '1998',
    system: 'cbse-ugc-india',
    website: 'https://www.dituniversity.edu.in'
  },
  {
    slug: 'amrita-cgpa-calculator',
    abbreviation: 'Amrita',
    name: 'Amrita Vishwa Vidyapeetham',
    location: 'Coimbatore, Tamil Nadu, India',
    country: 'India',
    description: 'Amrita Vishwa Vidyapeetham is a top-ranked multi-campus deemed research university in India with campuses in Coimbatore, Amritapuri, Bengaluru, Chennai, and Kochi.',
    est: '1994',
    system: 'cbse-ugc-india',
    website: 'https://www.amrita.edu'
  },
  {
    slug: 'kashmir-university-cgpa-calculator',
    abbreviation: 'Kashmir Univ',
    name: 'University of Kashmir',
    location: 'Srinagar, Jammu & Kashmir, India',
    country: 'India',
    description: 'The University of Kashmir is a NAAC A+ public university in Srinagar offering CBCS undergraduate, postgraduate, and research degrees across Jammu & Kashmir.',
    est: '1948',
    system: 'cbse-ugc-india',
    website: 'https://www.kashmiruniversity.net'
  },
  {
    slug: 'pec-cgpa-calculator',
    abbreviation: 'PEC',
    name: 'Punjab Engineering College (Deemed to be University)',
    location: 'Chandigarh, India',
    country: 'India',
    description: 'Punjab Engineering College (PEC Chandigarh) is one of India\'s oldest engineering institutions, famous for aerospace, computer science, and core engineering.',
    est: '1921',
    system: 'cbse-ugc-india',
    website: 'https://pec.ac.in'
  },
  {
    slug: 'gbu-cgpa-calculator',
    abbreviation: 'GBU',
    name: 'Gautam Buddha University',
    location: 'Greater Noida, Uttar Pradesh, India',
    country: 'India',
    description: 'Gautam Buddha University (GBU) is a state university in Greater Noida offering engineering, biotechnology, management, law, and humanities programs.',
    est: '2008',
    system: 'cbse-ugc-india',
    website: 'https://www.gbu.ac.in'
  },
  {
    slug: 'galgotias-university-cgpa-calculator',
    abbreviation: 'Galgotias',
    name: 'Galgotias University',
    location: 'Greater Noida, Uttar Pradesh, India',
    country: 'India',
    description: 'Galgotias University is a NAAC A+ private university in Greater Noida with a large student body across B.Tech, BCA, BBA, MBA, and law programs.',
    est: '2011',
    system: 'cbse-ugc-india',
    website: 'https://www.galgotiasuniversity.edu.in'
  },
  {
    slug: 'cuh-cgpa-calculator',
    abbreviation: 'CUH',
    name: 'Central University of Haryana',
    location: 'Mahendergarh, Haryana, India',
    country: 'India',
    description: 'Central University of Haryana (CUH) is a central public university established by the Government of India following the UGC Choice Based Credit System (CBCS).',
    est: '2009',
    system: 'cbse-ugc-india',
    website: 'https://www.cuh.ac.in'
  },
  {
    slug: 'jntuk-cgpa-calculator',
    abbreviation: 'JNTUK',
    name: 'Jawaharlal Nehru Technological University, Kakinada',
    location: 'Kakinada, Andhra Pradesh, India',
    country: 'India',
    description: 'JNTUK Kakinada is a major public technological university in Andhra Pradesh affiliating hundreds of engineering and pharmacy colleges under R16, R19, R20, and R23 regulations.',
    est: '1946',
    system: 'cbse-ugc-india',
    website: 'https://www.jntuk.edu.in'
  },
  {
    slug: 'jntua-cgpa-calculator',
    abbreviation: 'JNTUA',
    name: 'Jawaharlal Nehru Technological University, Anantapur',
    location: 'Anantapur, Andhra Pradesh, India',
    country: 'India',
    description: 'JNTUA Anantapur is a leading public technical university in Rayalaseema, Andhra Pradesh, regulating B.Tech, M.Tech, MBA, and MCA programs.',
    est: '1946',
    system: 'cbse-ugc-india',
    website: 'https://www.jntua.ac.in'
  },
  {
    slug: 'ignou-cgpa-calculator',
    abbreviation: 'IGNOU',
    name: 'Indira Gandhi National Open University (IGNOU)',
    location: 'New Delhi, India',
    country: 'India',
    description: 'IGNOU is the world\'s largest open university serving millions of distance and online learners across India and abroad under UGC grading regulations.',
    est: '1985',
    system: 'cbse-ugc-india',
    website: 'https://www.ignou.ac.in'
  },
  {
    slug: 'bhu-cgpa-calculator',
    abbreviation: 'BHU',
    name: 'Banaras Hindu University (BHU)',
    location: 'Varanasi, Uttar Pradesh, India',
    country: 'India',
    description: 'Banaras Hindu University (BHU) is a historic central research university in Varanasi offering multidisciplinary undergraduate and postgraduate programs on a 10-point CGPA scale.',
    est: '1916',
    system: 'cbse-ugc-india',
    website: 'https://www.bhu.ac.in'
  },
  {
    slug: 'chandigarh-university-cgpa-calculator',
    abbreviation: 'CU Mohali',
    name: 'Chandigarh University',
    location: 'Mohali, Punjab, India',
    country: 'India',
    description: 'Chandigarh University (CU) is a NAAC A+ private university near Chandigarh known for engineering, computing, management, and strong national placements.',
    est: '2012',
    system: 'cbse-ugc-india',
    website: 'https://www.cuchd.in'
  },
  // Tier-1 High-Volume US Universities (4.0 Scale)
  {
    slug: 'ucla-gpa-calculator',
    abbreviation: 'UCLA',
    name: 'University of California, Los Angeles',
    location: 'Los Angeles, California, USA',
    country: 'United States',
    description: 'UCLA is a top-ranked public research university operating on a quarter system and the standard 4.0 US GPA scale across undergraduate and graduate programs.',
    est: '1919',
    system: 'us-4-0',
    website: 'https://www.ucla.edu'
  },
  {
    slug: 'nyu-gpa-calculator',
    abbreviation: 'NYU',
    name: 'New York University',
    location: 'New York City, New York, USA',
    country: 'United States',
    description: 'New York University (NYU) is a major private global research university using a 4.0 GPA grading scale with plus/minus letter grades (A = 4.0, A- = 3.7, B+ = 3.3).',
    est: '1831',
    system: 'us-4-0',
    website: 'https://www.nyu.edu'
  },
  {
    slug: 'ut-austin-gpa-calculator',
    abbreviation: 'UT Austin',
    name: 'University of Texas at Austin',
    location: 'Austin, Texas, USA',
    country: 'United States',
    description: 'The University of Texas at Austin is a flagship public research university awarding grades on the standard 4.0 plus/minus GPA scale (A = 4.0, A- = 3.67/3.7, B+ = 3.33/3.3).',
    est: '1883',
    system: 'us-4-0',
    website: 'https://www.utexas.edu'
  },
  {
    slug: 'umich-gpa-calculator',
    abbreviation: 'UMich',
    name: 'University of Michigan',
    location: 'Ann Arbor, Michigan, USA',
    country: 'United States',
    description: 'The University of Michigan is a premier public research university in Ann Arbor calculating semester and cumulative GPA on a 4.0 honor-point scale.',
    est: '1817',
    system: 'us-4-0',
    website: 'https://umich.edu'
  },
  {
    slug: 'psu-gpa-calculator',
    abbreviation: 'Penn State',
    name: 'Pennsylvania State University',
    location: 'University Park, Pennsylvania, USA',
    country: 'United States',
    description: 'Penn State is one of the largest public research universities in the United States, using a 4.0 GPA scale across its campuses and World Campus programs.',
    est: '1855',
    system: 'us-4-0',
    website: 'https://www.psu.edu'
  },
  {
    slug: 'osu-gpa-calculator',
    abbreviation: 'Ohio State',
    name: 'The Ohio State University',
    location: 'Columbus, Ohio, USA',
    country: 'United States',
    description: 'The Ohio State University (OSU) is a flagship public land-grant university in Columbus computing cumulative Point-Hour Ratio (GPA) on a 4.0 scale.',
    est: '1870',
    system: 'us-4-0',
    website: 'https://www.osu.edu'
  },
  {
    slug: 'asu-gpa-calculator',
    abbreviation: 'ASU',
    name: 'Arizona State University',
    location: 'Tempe, Arizona, USA',
    country: 'United States',
    description: 'Arizona State University (ASU) is one of the largest public universities in the US by enrollment, using a 4.0 plus/minus grading scale (including A+ = 4.0/4.33 in select programs).',
    est: '1885',
    system: 'us-4-0',
    website: 'https://www.asu.edu'
  },
  {
    slug: 'purdue-gpa-calculator',
    abbreviation: 'Purdue',
    name: 'Purdue University',
    location: 'West Lafayette, Indiana, USA',
    country: 'United States',
    description: 'Purdue University is a globally renowned public STEM and engineering university calculating semester GPA and cumulative GPA index on a 4.0 scale.',
    est: '1869',
    system: 'us-4-0',
    website: 'https://www.purdue.edu'
  },
  {
    slug: 'uiuc-gpa-calculator',
    abbreviation: 'UIUC',
    name: 'University of Illinois Urbana-Champaign',
    location: 'Urbana-Champaign, Illinois, USA',
    country: 'United States',
    description: 'UIUC is a top-tier public research university known for computer science and engineering, using a 4.0 plus/minus GPA scale across all colleges.',
    est: '1867',
    system: 'us-4-0',
    website: 'https://illinois.edu'
  },
  {
    slug: 'georgia-tech-gpa-calculator',
    abbreviation: 'Georgia Tech',
    name: 'Georgia Institute of Technology',
    location: 'Atlanta, Georgia, USA',
    country: 'United States',
    description: 'Georgia Tech is a leading US public technological university using a straight 4.0 scale (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0) without plus/minus modifiers.',
    est: '1885',
    system: 'us-4-0',
    website: 'https://www.gatech.edu'
  },
  {
    slug: 'uf-gpa-calculator',
    abbreviation: 'UF',
    name: 'University of Florida',
    location: 'Gainesville, Florida, USA',
    country: 'United States',
    description: 'The University of Florida (UF) is a top-ranked public research university in Gainesville calculating cumulative GPA on a 4.0 plus/minus scale.',
    est: '1853',
    system: 'us-4-0',
    website: 'https://www.ufl.edu'
  },
  {
    slug: 'usc-gpa-calculator',
    abbreviation: 'USC',
    name: 'University of Southern California',
    location: 'Los Angeles, California, USA',
    country: 'United States',
    description: 'USC is a leading private research university in Los Angeles calculating undergraduate and graduate GPA on the standard 4.0 plus/minus scale.',
    est: '1880',
    system: 'us-4-0',
    website: 'https://www.usc.edu'
  },
  {
    slug: 'uw-gpa-calculator',
    abbreviation: 'UW Seattle',
    name: 'University of Washington',
    location: 'Seattle, Washington, USA',
    country: 'United States',
    description: 'The University of Washington (UW) uses a decimal 4.0 grading scale (0.0 to 4.0 in 0.1 increments) across its Seattle, Bothell, and Tacoma campuses.',
    est: '1861',
    system: 'us-4-0',
    website: 'https://www.washington.edu'
  },
  {
    slug: 'ucsd-gpa-calculator',
    abbreviation: 'UCSD',
    name: 'University of California, San Diego',
    location: 'La Jolla, California, USA',
    country: 'United States',
    description: 'UC San Diego is a premier public STEM research university operating on a quarter system with a 4.0 plus/minus GPA grading scale.',
    est: '1960',
    system: 'us-4-0',
    website: 'https://ucsd.edu'
  },
  {
    slug: 'cornell-gpa-calculator',
    abbreviation: 'Cornell',
    name: 'Cornell University',
    location: 'Ithaca, New York, USA',
    country: 'United States',
    description: 'Cornell University is an Ivy League research university in Ithaca using a 4.0/4.3 plus/minus grading scale across its undergraduate and graduate schools.',
    est: '1865',
    system: 'us-4-0',
    website: 'https://www.cornell.edu'
  },
  {
    slug: 'upenn-gpa-calculator',
    abbreviation: 'UPenn',
    name: 'University of Pennsylvania',
    location: 'Philadelphia, Pennsylvania, USA',
    country: 'United States',
    description: 'The University of Pennsylvania (Penn) is an Ivy League institution home to Wharton and Penn Engineering, calculating GPA on a 4.0 scale.',
    est: '1740',
    system: 'us-4-0',
    website: 'https://www.upenn.edu'
  },
  // Tier-1 High-Volume UK Russell Group Universities
  {
    slug: 'manchester-gpa-calculator',
    abbreviation: 'Manchester',
    name: 'University of Manchester',
    location: 'Manchester, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Manchester is a leading UK Russell Group university awarding Honours degrees classified as First Class (70%+), 2:1 (60–69%), 2:2 (50–59%), and Third (40–49%).',
    est: '1824',
    system: 'uk-honours',
    website: 'https://www.manchester.ac.uk'
  },
  {
    slug: 'edinburgh-gpa-calculator',
    abbreviation: 'Edinburgh',
    name: 'University of Edinburgh',
    location: 'Edinburgh, Scotland, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Edinburgh is a historic Scottish Russell Group university using the UK Honours Common Marking Scheme (70%+ First, 60–69% 2:1, 50–59% 2:2, 40–49% Third).',
    est: '1583',
    system: 'uk-honours',
    website: 'https://www.ed.ac.uk'
  },
  {
    slug: 'kcl-gpa-calculator',
    abbreviation: 'KCL',
    name: "King's College London",
    location: 'London, United Kingdom',
    country: 'United Kingdom',
    description: "King's College London (KCL) is a prestigious London Russell Group university awarding UK Honours degree classifications based on weighted module percentages.",
    est: '1829',
    system: 'uk-honours',
    website: 'https://www.kcl.ac.uk'
  },
  {
    slug: 'warwick-gpa-calculator',
    abbreviation: 'Warwick',
    name: 'University of Warwick',
    location: 'Coventry, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Warwick is a top-ranked UK research university classifying undergraduate Honours degrees using weighted Year 2 and Year 3 percentage marks.',
    est: '1965',
    system: 'uk-honours',
    website: 'https://warwick.ac.uk'
  },
  {
    slug: 'bristol-gpa-calculator',
    abbreviation: 'Bristol',
    name: 'University of Bristol',
    location: 'Bristol, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Bristol is a Russell Group research university using the UK percentage marking scale for First Class, 2:1, 2:2, and Third Class Honours.',
    est: '1876',
    system: 'uk-honours',
    website: 'https://www.bristol.ac.uk'
  },
  {
    slug: 'leeds-gpa-calculator',
    abbreviation: 'Leeds',
    name: 'University of Leeds',
    location: 'Leeds, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Leeds is one of the largest UK Russell Group universities calculating degree classification from credit-weighted Level 2 and Level 3 module marks.',
    est: '1904',
    system: 'uk-honours',
    website: 'https://www.leeds.ac.uk'
  },
  {
    slug: 'birmingham-gpa-calculator',
    abbreviation: 'Birmingham',
    name: 'University of Birmingham',
    location: 'Birmingham, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Birmingham is a founding Russell Group university classifying Honours degrees on the standard UK 0–100% scale (70%+ First, 60–69% 2:1).',
    est: '1900',
    system: 'uk-honours',
    website: 'https://www.birmingham.ac.uk'
  },
  {
    slug: 'nottingham-gpa-calculator',
    abbreviation: 'Nottingham',
    name: 'University of Nottingham',
    location: 'Nottingham, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Nottingham is a major UK Russell Group institution awarding Honours classifications from weighted stage percentage averages.',
    est: '1881',
    system: 'uk-honours',
    website: 'https://www.nottingham.ac.uk'
  },
  {
    slug: 'glasgow-gpa-calculator',
    abbreviation: 'Glasgow',
    name: 'University of Glasgow',
    location: 'Glasgow, Scotland, United Kingdom',
    country: 'United Kingdom',
    description: 'The University of Glasgow is one of Scotland\'s ancient universities using a 22-point Honours grade-point schedule mapped to UK Honours classifications.',
    est: '1451',
    system: 'uk-honours',
    website: 'https://www.gla.ac.uk'
  },
  {
    slug: 'lse-gpa-calculator',
    abbreviation: 'LSE',
    name: 'London School of Economics and Political Science',
    location: 'London, United Kingdom',
    country: 'United Kingdom',
    description: 'LSE is a world-leading social sciences university in London awarding UK Honours degree classifications (First, 2:1, 2:2, Third) from weighted course percentages.',
    est: '1895',
    system: 'uk-honours',
    website: 'https://www.lse.ac.uk'
  },
  // Tier-1 High-Volume Canadian Universities (4.0, 4.33, 9.0, 12.0 scales)
  {
    slug: 'york-gpa-calculator',
    abbreviation: 'YorkU',
    name: 'York University',
    location: 'Toronto, Ontario, Canada',
    country: 'Canada',
    description: 'York University in Toronto is one of Canada\'s largest universities and uses a distinctive 9.0 GPA scale (9 = A+ 90–100%, 8 = A 80–89%, 7 = B+ 75–79%).',
    est: '1959',
    system: 'can-9-0',
    website: 'https://www.yorku.ca'
  },
  {
    slug: 'mcmaster-gpa-calculator',
    abbreviation: 'McMaster',
    name: 'McMaster University',
    location: 'Hamilton, Ontario, Canada',
    country: 'Canada',
    description: 'McMaster University in Hamilton is a top Canadian medical-doctoral university operating on its well-known 12.0 GPA scale (12 = A+ 90–100%, 11 = A 85–89%, 10 = A- 80–84%).',
    est: '1887',
    system: 'can-12-0',
    website: 'https://www.mcmaster.ca'
  },
  {
    slug: 'western-gpa-calculator',
    abbreviation: 'Western',
    name: 'Western University',
    location: 'London, Ontario, Canada',
    country: 'Canada',
    description: 'Western University (UWO) in Ontario reports percentage grades (80%+ = A) which convert to the OMSAS 4.0 GPA scale for medical, law, and graduate admissions.',
    est: '1878',
    system: 'us-4-0',
    website: 'https://www.uwo.ca'
  },
  {
    slug: 'queens-gpa-calculator',
    abbreviation: "Queen's",
    name: "Queen's University",
    location: 'Kingston, Ontario, Canada',
    country: 'Canada',
    description: "Queen's University in Kingston uses a 4.3 GPA scale (A+ = 4.3, A = 4.0, A- = 3.7, B+ = 3.3) across Arts, Science, Engineering, and Smith Commerce.",
    est: '1841',
    system: 'can-4-33',
    website: 'https://www.queensu.ca'
  },
  {
    slug: 'ualberta-gpa-calculator',
    abbreviation: 'UAlberta',
    name: 'University of Alberta',
    location: 'Edmonton, Alberta, Canada',
    country: 'Canada',
    description: 'The University of Alberta is a top Canadian research university calculating term and cumulative GPA on a 4.0 letter-grade scale (A+ and A = 4.0, A- = 3.7).',
    est: '1908',
    system: 'us-4-0',
    website: 'https://www.ualberta.ca'
  },
  {
    slug: 'sfu-gpa-calculator',
    abbreviation: 'SFU',
    name: 'Simon Fraser University',
    location: 'Burnaby, British Columbia, Canada',
    country: 'Canada',
    description: 'Simon Fraser University (SFU) in British Columbia uses the Canadian 4.33 GPA scale (A+ = 4.33, A = 4.00, A- = 3.67, B+ = 3.33).',
    est: '1965',
    system: 'can-4-33',
    website: 'https://www.sfu.ca'
  },
  {
    slug: 'uottawa-gpa-calculator',
    abbreviation: 'uOttawa',
    name: 'University of Ottawa',
    location: 'Ottawa, Ontario, Canada',
    country: 'Canada',
    description: 'The University of Ottawa uses a 10-point official grade-point scale (A+ = 10, A = 9, A- = 8) convertible to OMSAS 4.0 GPA and percentage averages.',
    est: '1848',
    system: 'us-4-0',
    website: 'https://www.uottawa.ca'
  },
  // Tier-1 High-Volume Australian Universities (7.0 GPA & WAM)
  {
    slug: 'unsw-gpa-calculator',
    abbreviation: 'UNSW',
    name: 'University of New South Wales (UNSW Sydney)',
    location: 'Sydney, New South Wales, Australia',
    country: 'Australia',
    description: 'UNSW Sydney is a leading Group of Eight Australian university evaluating students via Weighted Average Mark (WAM, 0–100) and the Australian 7-point GPA scale (HD = 7, D = 6, CR = 5, PS = 4).',
    est: '1949',
    system: 'aus-7-0',
    website: 'https://www.unsw.edu.au'
  },
  {
    slug: 'uq-gpa-calculator',
    abbreviation: 'UQ',
    name: 'University of Queensland',
    location: 'Brisbane, Queensland, Australia',
    country: 'Australia',
    description: 'The University of Queensland (UQ) uses the official Australian 7-point GPA scale (7 = High Distinction 85–100%, 6 = Distinction 75–84%, 5 = Credit 65–74%, 4 = Pass 50–64%).',
    est: '1909',
    system: 'aus-7-0',
    website: 'https://www.uq.edu.au'
  },
  {
    slug: 'monash-gpa-calculator',
    abbreviation: 'Monash',
    name: 'Monash University',
    location: 'Melbourne, Victoria, Australia',
    country: 'Australia',
    description: 'Monash University is Australia\'s largest university by enrollment, tracking academic performance via WAM (Weighted Average Mark) alongside Australian 4.0 and 7.0 GPA equivalents.',
    est: '1958',
    system: 'aus-7-0',
    website: 'https://www.monash.edu'
  },
  {
    slug: 'uts-gpa-calculator',
    abbreviation: 'UTS',
    name: 'University of Technology Sydney',
    location: 'Sydney, New South Wales, Australia',
    country: 'Australia',
    description: 'UTS is a premier Australian technology university awarding High Distinction (HD), Distinction (D), Credit (C), and Pass (P) grades mapped to WAM and 7-point GPA.',
    est: '1988',
    system: 'aus-7-0',
    website: 'https://www.uts.edu.au'
  },
  {
    slug: 'rmit-gpa-calculator',
    abbreviation: 'RMIT',
    name: 'RMIT University',
    location: 'Melbourne, Victoria, Australia',
    country: 'Australia',
    description: 'RMIT University in Melbourne awards HD (80–100%), DI (70–79%), CR (60–69%), and PA (50–59%) grades mapped to Australian 4.0/7.0 GPA and WAM.',
    est: '1887',
    system: 'aus-7-0',
    website: 'https://www.rmit.edu.au'
  },
  {
    slug: 'uwa-gpa-calculator',
    abbreviation: 'UWA',
    name: 'University of Western Australia',
    location: 'Perth, Western Australia, Australia',
    country: 'Australia',
    description: 'UWA is a Group of Eight research university in Perth using the Australian 7.0 GPA scale (HD = 7, D = 6, CR = 5, P = 4) and Weighted Average Mark (WAM).',
    est: '1911',
    system: 'aus-7-0',
    website: 'https://www.uwa.edu.au'
  },
  // Tier-1 High-Volume German Universities (Modified Bavarian Formula & ECTS)
  {
    slug: 'rwth-aachen-gpa-calculator',
    abbreviation: 'RWTH Aachen',
    name: 'RWTH Aachen University',
    location: 'Aachen, Germany',
    country: 'Germany',
    description: 'RWTH Aachen is Germany\'s largest technical university, using the German 1.0–5.0 grading scale (1.0 = Sehr Gut, 4.0 = Ausreichend) and Modified Bavarian Formula for international applicants.',
    est: '1870',
    system: 'ects',
    website: 'https://www.rwth-aachen.de'
  },
  {
    slug: 'lmu-munich-gpa-calculator',
    abbreviation: 'LMU Munich',
    name: 'Ludwig Maximilian University of Munich',
    location: 'Munich, Germany',
    country: 'Germany',
    description: 'LMU Munich is one of Europe\'s top research universities grading students on the German 1.0 (best) to 5.0 (fail) scale and ECTS credits.',
    est: '1472',
    system: 'ects',
    website: 'https://www.lmu.de'
  },
  {
    slug: 'tu-berlin-gpa-calculator',
    abbreviation: 'TU Berlin',
    name: 'Technical University of Berlin',
    location: 'Berlin, Germany',
    country: 'Germany',
    description: 'TU Berlin is a leading TU9 German engineering university using the German 1.0–5.0 grading system and uni-assist Modified Bavarian Formula for Master\'s admissions.',
    est: '1879',
    system: 'ects',
    website: 'https://www.tu.berlin'
  },
  {
    slug: 'kit-karlsruhe-gpa-calculator',
    abbreviation: 'KIT',
    name: 'Karlsruhe Institute of Technology',
    location: 'Karlsruhe, Germany',
    country: 'Germany',
    description: 'KIT is a top German STEM and engineering research university awarding ECTS credits and German grades from 1.0 (Very Good) to 4.0 (Pass).',
    est: '1825',
    system: 'ects',
    website: 'https://www.kit.edu'
  },
  {
    slug: 'heidelberg-gpa-calculator',
    abbreviation: 'Heidelberg',
    name: 'Heidelberg University',
    location: 'Heidelberg, Germany',
    country: 'Germany',
    description: 'Heidelberg University is Germany\'s oldest university, using the German 1.0–5.0 academic grade scale and ECTS credit weighting.',
    est: '1386',
    system: 'ects',
    website: 'https://www.uni-heidelberg.de'
  },
  {
    slug: 'fau-erlangen-gpa-calculator',
    abbreviation: 'FAU Erlangen',
    name: 'Friedrich-Alexander-Universität Erlangen-Nürnberg',
    location: 'Erlangen & Nuremberg, Germany',
    country: 'Germany',
    description: 'FAU Erlangen-Nuremberg is a major German research university popular with international STEM Master\'s applicants, converting foreign grades via the Modified Bavarian Formula.',
    est: '1743',
    system: 'ects',
    website: 'https://www.fau.eu'
  }
];

/**
 * Institution-specific official CGPA-to-Percentage conversion rules & official notes.
 * Ensures every university page displays accurate, non-generic conversion formulas.
 */
export const universityFormulaOverrides = {
  'vtu-cgpa-calculator': {
    conversionRule: 'minus-0-75',
    officialNote: 'VTU (Visvesvaraya Technological University) officially uses Percentage = (CGPA − 0.75) × 10 for the 2015, 2017, and 2018 CBCS schemes. For the newer 2021 and 2022 schemes, VTU updated the formula to Percentage = CGPA × 10.'
  },
  'makaut-cgpa-calculator': {
    conversionRule: 'minus-0-75',
    officialNote: 'MAKAUT (formerly WBUT) officially prescribes Percentage = (DGPA/CGPA − 0.75) × 10 for converting both semester SGPA and final DGPA/CGPA to percentage marks.'
  },
  'csvtu-cgpa-calculator': {
    conversionRule: 'minus-0-75',
    officialNote: 'CSVTU Bhilai uses Percentage = (CPI/CGPA − 0.75) × 10 under its CBCS engineering regulations (with CPI × 10 − 7.5 printed on official grade sheets).'
  },
  'dbatu-cgpa-calculator': {
    conversionRule: 'minus-0-75',
    officialNote: 'DBATU Lonere converts CGPA to percentage using the formula Percentage = (CGPA − 0.75) × 10 for B.Tech and M.Tech degree conversions (or CGPA × 10 − 7.5).'
  },
  'mumbai-university-cgpa-calculator': {
    conversionRule: 'mumbai-university',
    officialNote: 'Mumbai University (CBCS 10-point grading system, Circular No. UG/01 of 2018) uses the official linear formula Percentage = (7.1 × CGPA) + 11. Older 7-point batches use (7.25 × CGPA) + 11.'
  },
  'sppu-cgpa-calculator': {
    conversionRule: 'sppu-8-9',
    officialNote: 'Savitribai Phule Pune University (SPPU) uses Percentage = CGPA × 8.9 for the 2019 pattern (Circular No. 322/2020). Some engineering slabs also apply CGPA × 8.8 or tiered grade-band conversions — verify against your marksheet reverse.'
  },
  'gtu-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'Gujarat Technological University (GTU) officially converts SPI, CPI, and CGPA to percentage using the formula Percentage = (CGPA − 0.5) × 10.'
  },
  'jntuh-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'JNTUH Hyderabad (R16, R18, R22 regulations) officially specifies Percentage = (CGPA − 0.5) × 10 on the back of official grade memos.'
  },
  'jntuk-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'JNTUK Kakinada officially applies Percentage = (CGPA − 0.5) × 10 (or CGPA × 10 − 5) for R16, R19, R20, and R23 B.Tech regulations.'
  },
  'jntua-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'JNTUA Anantapur uses the official formula Percentage = (CGPA − 0.5) × 10 for converting CGPA/SGPA to equivalent aggregate percentage.'
  },
  'bput-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'BPUT Odisha officially defines Equivalent Percentage = (CGPA − 0.5) × 10 for B.Tech, MBA, MCA, and B.Pharm degrees.'
  },
  'iet-davv-gpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'IET DAVV Indore (Devi Ahilya Vishwavidyalaya) uses Percentage = (CGPA − 0.5) × 10 for engineering grade conversions.'
  },
  'kiit-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'KIIT Deemed to be University officially calculates equivalent percentage as Percentage = (CGPA − 0.5) × 10 on transcript conversion certificates.'
  },
  'nit-rourkela-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'NIT Rourkela officially converts CGPA to percentage using the formula Percentage = (CGPA − 0.5) × 10.'
  },
  'nit-warangal-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'NIT Warangal uses Percentage = (CGPA − 0.5) × 10 for official percentage equivalence certificates.'
  },
  'nit-surathkal-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'NITK Surathkal uses Percentage = (CGPA − 0.5) × 10 for equivalent percentage conversion on academic transcripts.'
  },
  'nit-calicut-cgpa-calculator': {
    conversionRule: 'iet-davv',
    officialNote: 'NIT Calicut officially specifies Equivalent Percentage = (CGPA − 0.5) × 10 (note: some earlier batches used CGPA × 10; confirm your batch ordinance).'
  },
  'anna-university-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Anna University (Regulation 2017 & Regulation 2021) officially uses Percentage = CGPA × 10 for converting CGPA and GPA to marks percentage.'
  },
  'aktu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'AKTU (Dr. A.P.J. Abdul Kalam Technical University, Lucknow) officially uses Percentage = CGPA × 10 for B.Tech, B.Pharm, and MBA CBCS programs.'
  },
  'ktu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'APJ Abdul Kalam Technological University (KTU Kerala) uses Percentage = CGPA × 10 for the 2019 and 2024 schemes. Older 2015 scheme students use (CGPA × 10) − 3.75 or check the KTU conversion circular.'
  },
  'rgpv-cgpa-calculator': {
    conversionRule: 'rgpv',
    officialNote: 'RGPV Bhopal (Rajiv Gandhi Proudyogiki Vishwavidyalaya) officially specifies Equivalent Percentage = CGPA × 10 (and SGPA × 10) for CBCS engineering programs.'
  },
  'sgsits-cgpa-calculator': {
    conversionRule: 'rgpv',
    officialNote: 'SGSITS Indore follows the 10-point grading system with Percentage = CGPA × 10 for autonomous engineering degree conversions.'
  },
  'rtu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Rajasthan Technical University (RTU Kota) uses Percentage = CGPA × 10 for converting B.Tech CGPA and SGPA into percentage.'
  },
  'vit-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'VIT (Vellore Institute of Technology) officially certifies Percentage = CGPA × 10 across Vellore, Chennai, AP, and Bhopal campuses.'
  },
  'srm-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'SRM Institute of Science and Technology officially converts CGPA to percentage using Percentage = CGPA × 10.'
  },
  'manipal-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Manipal Academy of Higher Education (MAHE / MIT Manipal) uses Percentage = CGPA × 10 for transcript equivalence.'
  },
  'iit-delhi-gpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'IIT Delhi awards grades on a 10-point scale and certifies Percentage = CGPA × 10 where percentage equivalence is required.'
  },
  'iit-bombay-gpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'IIT Bombay uses a 10-point CPI/SPI scale; for external forms requiring percentage, CPI × 10 is commonly applied (note: IIT Bombay does not formally equate CPI to percentage on transcripts).'
  },
  'iit-madras-gpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'IIT Madras uses a 10-point CGPA scale; Percentage = CGPA × 10 is the standard conversion used when external applications require percentages.'
  },
  'iit-kharagpur-gpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'IIT Kharagpur officially converts CGPA on its 10-point scale using Percentage = CGPA × 10 (some older circulars reference (CGPA − 0.5) × 10; check your senate certificate).'
  },
  'iit-roorkee-gpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'IIT Roorkee uses a 10-point CGPA scale with standard Percentage = CGPA × 10 (earlier ordinances used CGPA × 9.5 for select batches).'
  },
  'bits-pilani-gpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'BITS Pilani operates on a 10-point CGPA scale; Percentage = CGPA × 10 is used whenever a percentage equivalent is requested.'
  },
  'dtu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Delhi Technological University (DTU) officially specifies Equivalent Percentage = CGPA × 10 on official grade sheets.'
  },
  'nit-trichy-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'NIT Tiruchirappalli (NIT Trichy) officially certifies Equivalent Percentage = CGPA × 10.'
  },
  'manit-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'MANIT Bhopal (NIT Bhopal) uses a 10-point CGPA scale with Percentage = CGPA × 10 for standard equivalence.'
  },
  'iiit-hyderabad-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'IIIT Hyderabad follows a 10-point CGPA system with Percentage = CGPA × 10 for general equivalence.'
  },
  'delhi-university-cgpa-calculator': {
    conversionRule: 'cbse-ugc-india',
    officialNote: 'University of Delhi (DU) uses Percentage = CGPA × 9.5 for CBCS batches admitted before 2022. Under the NEP 2022 UGCF framework (batches from 2022–23 onward), DU updated the official multiplier to CGPA × 10.'
  },
  'mdu-cgpa-calculator': {
    conversionRule: 'cbse-ugc-india',
    officialNote: 'Maharshi Dayanand University (MDU Rohtak) officially uses Percentage = CGPA × 9.5 under UGC CBCS regulations (and SGPA × 9.5 for semester marksheets).'
  },
  'panjab-university-cgpa-calculator': {
    conversionRule: 'cbse-ugc-india',
    officialNote: 'Panjab University Chandigarh applies Percentage = CGPA × 9.5 for UGC CBCS courses (some engineering departments use CGPA × 10).'
  },
  'gndu-cgpa-calculator': {
    conversionRule: 'cbse-ugc-india',
    officialNote: 'Guru Nanak Dev University (GNDU Amritsar) officially uses Percentage = CGPA × 9.5 for CBCS credit-based programs (select courses apply × 10).'
  },
  'ptu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'IKGPTU (Punjab Technical University) commonly uses Percentage = CGPA × 10 (or CGPA × 9.5 depending on the course ordinance — check your DMC reverse).'
  },
  'sgbau-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Sant Gadge Baba Amravati University (SGBAU) uses a 10-point CBCS grading scale; Percentage = CGPA × 10 (some engineering regulations use (CGPA − 0.75) × 10 or CGPA × 9.5).'
  },
  'lpu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Lovely Professional University (LPU) uses Percentage = CGPA × 9.5 or CGPA × 10 depending on batch; verify your LPU UMS transcript note (CGPA × 9 is also used in select older batches).'
  },
  'amity-university-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Amity University uses Percentage = CGPA × 10 for converting 10-point CGPA/SGPA to percentage.'
  },
  'thapar-university-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Thapar Institute of Engineering and Technology (TIET Patiala) uses Percentage = CGPA × 10 for standard equivalence.'
  },
  'ggsipu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Guru Gobind Singh Indraprastha University (GGSIPU / IPU Delhi) officially specifies Equivalent Percentage = CGPA × 10.'
  },
  'amrita-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Amrita Vishwa Vidyapeetham officially uses Percentage = CGPA × 10 (with older regulations noting CGPA × 9.5 in select streams).'
  },
  'kl-university-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'KL University uses Percentage = CGPA × 10 (or (CGPA − 0.75) × 10 for select older batches; check your official grade card).'
  },
  'geu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Graphic Era Deemed to be University (GEU) uses Percentage = CGPA × 10 for B.Tech and postgraduate degree equivalence.'
  },
  'upes-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'UPES Dehradun uses Percentage = CGPA × 10 for converting 10-point SGPA/CGPA to percentage.'
  },
  'dit-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'DIT University Dehradun converts 10-point CGPA to percentage using Percentage = CGPA × 10.'
  },
  'pec-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Punjab Engineering College (PEC Chandigarh) officially converts 10-point CGPA using Percentage = CGPA × 10.'
  },
  'gbu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Gautam Buddha University (GBU Greater Noida) uses Percentage = CGPA × 10 for 10-point CGPA equivalence.'
  },
  'galgotias-university-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Galgotias University converts 10-point CGPA to percentage using Percentage = CGPA × 10.'
  },
  'chandigarh-university-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Chandigarh University (CU Mohali) officially uses Percentage = CGPA × 10 on degree conversion certificates.'
  },
  'bhu-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Banaras Hindu University (BHU) uses Percentage = CGPA × 10 for its 10-point CBCS grading scale.'
  },
  'ignou-cgpa-calculator': {
    conversionRule: 'cbse-ugc-india',
    officialNote: 'IGNOU follows UGC grading guidelines where 10-point CGPA converts via Percentage = CGPA × 9.5 (for 5-point A–E letter grades, check IGNOU\'s grade card weighted average).'
  },
  'sastra-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'SASTRA Deemed University uses Percentage = CGPA × 10 on its 10-point grading system.'
  },
  'sathyabama-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'Sathyabama Institute of Science and Technology uses Percentage = CGPA × 10 for CGPA-to-percentage conversion.'
  },
  'nmims-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'NMIMS uses a 4.0 or 10.0 CGPA scale depending on school (MPSTME/SBM); 10-point courses convert via CGPA × 10.'
  },
  'cusat-cgpa-calculator': {
    conversionRule: 'standard-10-point',
    officialNote: 'CUSAT Kochi converts 10-point CGPA to percentage via Percentage = (CGPA − 0.5) × 10 or CGPA × 10 depending on regulation; confirm your scheme ordinance.'
  }
};

/**
 * Returns the resolved conversion rule ID and official note for any university entry.
 */
export function getUniversityConversionMeta(uni) {
  const override = universityFormulaOverrides[uni.slug];
  if (override) {
    return override;
  }
  const fallbackRuleBySystem = {
    'cbse-ugc-india': 'cbse-ugc-india',
    'rgpv': 'rgpv',
    'us-4-0': 'us-4-0',
    'pk-bd-unis': 'pk-bd-unis',
    'five-point': 'five-point',
    'aus-7-0': 'aus-7-0',
    'can-4-33': 'can-4-33',
    'ects': 'ects',
    'uk-honours': 'uk-honours',
    'sg-5-0': 'sg-5-0',
    'nz-9-0': 'nz-9-0',
    'my-4-0': 'my-4-0',
    'can-9-0': 'can-9-0',
    'can-12-0': 'can-12-0',
    'icse-board': 'icse-board'
  };
  const ruleId = fallbackRuleBySystem[uni.system] || 'cbse-ugc-india';
  return {
    conversionRule: ruleId,
    officialNote: `${uni.name} follows the ${uni.country === 'India' ? 'UGC 10-point grading framework' : `${uni.country} university grading scale`}. Always verify final percentage equivalence against your official ${uni.abbreviation} transcript or registrar circular.`
  };
}


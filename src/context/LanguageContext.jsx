import React, { createContext, useContext, useState, useEffect } from 'react';

const TRANSLATIONS = {
  en: {},
  hi: {
    // Navigation
    Home: 'होम',
    'About Us': 'हमारे बारे में',
    Products: 'उत्पाद',
    News: 'समाचार',
    FAQ: 'सामान्य प्रश्न',
    Status: 'स्थिति',
    'Contact Us': 'संपर्क करें',
    'Product Search': 'उत्पाद खोजें',
    'Wire & Cable Processing Line': 'वायर और केबल प्रोसेसिंग लाइन',
    'Terminal Crimping Machine': 'टर्मिनल क्रिम्पिंग मशीन',
    'Cutting & Stripping Machine': 'कटिंग और स्ट्रिपिंग मशीन',
    'Auxiliary Equipment': 'सहायक उपकरण',
    'Special Application Machine': 'विशेष अनुप्रयोग मशीन',
    'FAKRA Intelligent Processing Line': 'FAKRA इंटेलिजेंट प्रोसेसिंग लाइन',
    'HSD Intelligent Processing Line': 'HSD इंटेलिजेंट प्रोसेसिंग लाइन',
    'Ethernet Intelligent Processing Line': 'ईथरनेट इंटेलिजेंट प्रोसेसिंग लाइन',
    'New Energy High-Voltage Processing Line': 'न्यू एनर्जी हाई-वोल्टेज प्रोसेसिंग लाइन',
    'Automatic Terminal Crimping Machine': 'ऑटोमैटिक टर्मिनल क्रिम्पिंग मशीन',
    'Semi-Automatic Terminal Crimping Machine': 'सेमी-ऑटोमैटिक टर्मिनल क्रिम्पिंग मशीन',
    'Wire Cutting & Stripping Machine': 'वायर कटिंग और स्ट्रिपिंग मशीन',
    'Coaxial Cable Stripping Machine': 'कोएक्सियल केबल स्ट्रिपिंग मशीन',
    'Semi-Automatic Stripping Machine': 'सेमी-ऑटोमैटिक स्ट्रिपिंग मशीन',
    'Wire Pre-Feeder': 'वायर प्री-फीडर',
    'Wire Inspecting Machine': 'वायर इंस्पेक्टिंग मशीन',
    'Heat Shrink Tube Machine': 'हीट श्रिंक ट्यूब मशीन',
    'Wire Twisting and Tinning Machine': 'वायर ट्विस्टिंग और टिनिंग मशीन',
    'Wire Winding and Tying Machine': 'वायर वाइंडिंग और टाइंग मशीन',
    'Tube Cutting Machine': 'ट्यूब कटिंग मशीन',
    'Shielding Net Machine': 'शील्डिंग नेट मशीन',
    'Ultrasonic welding machine': 'अल्ट्रासोनिक वेल्डिंग मशीन',

    // Home Stats & CTA
    Established: 'स्थापना वर्ष',
    'Invention Patents': 'आविष्कार पेटेंट',
    Employees: 'कर्मचारी',
    'Factory area': 'फ़ैक्टरी क्षेत्रफल',
    'Professional Supplier': 'पेशेवर आपूर्तिकर्ता',
    'Consult Now': 'अभी परामर्श लें',

    // Home Six Main Series
    'Our Products': 'हमारे उत्पाद',
    'Six Main Series': 'छह मुख्य श्रृंखलाएँ',
    'Fakra Intelligent Production Line Series': 'फकरा इंटेलिजेंट प्रोडक्शन लाइन सीरीज़',
    'HSD Intelligent Processing Line Series': 'एचएसडी इंटेलिजेंट प्रोसेसिंग लाइन सीरीज़',
    'Ethernet Intelligent Machining Center': 'ईथरनेट इंटेलिजेंट मशीनिंग सेंटर',
    'New Energy High Voltage Production Line Series': 'न्यू एनर्जी हाई वोल्टेज प्रोडक्शन लाइन सीरीज़',
    'Automatic（semi-automatic） Terminal Crimping Machine': 'ऑटोमैटिक (सेमी-ऑटोमैटिक) टर्मिनल क्रिम्पिंग मशीन',

    // Home About
    'Read More': 'और पढ़ें',
    'Read More >': 'और पढ़ें >',
    'home_about_text':
      'जिआंगसु रेजेनाटो ऑटोमेशन इक्विपमेंट कं., लिमिटेड, जिसकी स्थापना 2001 में हुई थी, चीन में एक बड़े पैमाने की वायर हार्नेस स्वचालित इंटेलिजेंट उपकरण निर्माता कंपनी है। कंपनी 50 म्यू क्षेत्र में फैली है, जिसका प्लांट क्षेत्रफल 45,000 वर्ग मीटर है। इसमें 500+ कर्मचारी हैं, एक अनुभवी डिज़ाइन और प्रबंधन टीम है, और इसने ISO9001, ISO45001 आदि प्रमाणपत्र प्राप्त किए हैं।',

    // Home Testimonials
    'Our Aim Is To Satisfy Our Customers': 'हमारा उद्देश्य ग्राहकों को संतुष्ट करना है',
    'Happy Customer Says': 'संतुष्ट ग्राहकों के विचार',
    'From USA': 'यूएसए से',
    'From Malaysia': 'मलेशिया से',
    'From France': 'फ़्रांस से',
    'From Canada': 'कनाडा से',

    // Home Why Choose Us
    'Reasons To Choose Regenato': 'रेजेनाटो को चुनने के कारण',
    'Why Choose Us': 'हमें क्यों चुनें',
    'Automated Equipment': 'स्वचालित उपकरण',
    'Many International Certifications': 'अनेक अंतर्राष्ट्रीय प्रमाणन',
    'One-Stop Service': 'वन-स्टॉप सेवा',
    'Fast And Reliable Delivery': 'तेज़ और विश्वसनीय डिलीवरी',
    'Solar Energy Industry': 'सौर ऊर्जा उद्योग',
    'Communication Industry': 'संचार उद्योग',

    // Home News
    'Learn About Our Latest News': 'हमारी नवीनतम खबरों के बारे में जानें',
    'News Center': 'समाचार केंद्र',
    'NEWS CENTER': 'समाचार केंद्र',

    // Footer
    footer_statement_1:
      'हमारी कंपनी उत्पाद निर्माण के लिए ISO 9000 गुणवत्ता मानक का कड़ाई से पालन करती है, और उत्कृष्ट बिक्री-पश्चात सेवा तथा प्रथम श्रेणी के सटीक प्रसंस्करण उपकरण प्रदान करती है।',
    footer_statement_2:
      'रेजेनाटो के प्रति आपके समर्थन और ध्यान के लिए धन्यवाद। अधिक विस्तृत जानकारी के लिए कृपया बेझिझक हमसे संपर्क करें।',
    'Name:': 'नाम:',
    'Mobile:': 'मोबाइल:',
    'E-mail:': 'ई-मेल:',
    'Message:': 'संदेश:',
    'Verification code': 'सत्यापन कोड',
    Submit: 'सबमिट करें',
    Sitemap: 'साइटमैप',
    'All tags': 'सभी टैग',
    'Privacy Policy': 'गोपनीयता नीति',

    // Six Main Series Descriptions
    'The whole machine line is mainly used for processing the Fakra cable, the machine is made with module style, stable working performance and high quanlified rate. It also can do the intelligent management, to tracking the records of the inspection and production procedures during the daily working, it also can connect to the MES system and share the data, in orderto improve the product quality and reduce labor cost .':
      'यह पूरी मशीन लाइन मुख्य रूप से फकरा (Fakra) केबल की प्रोसेसिंग के लिए उपयोग की जाती है। यह मॉड्यूलर शैली में बनी है, स्थिर कार्य प्रदर्शन और उच्च गुणवत्ता दर प्रदान करती है। यह दैनिक कार्य के दौरान निरीक्षण और उत्पादन प्रक्रियाओं का रिकॉर्ड ट्रैक करने के लिए इंटेलिजेंट प्रबंधन करती है और MES सिस्टम से जुड़कर डेटा साझा कर सकती है।',
    "Regenato's independent appearance design, the overall structure is solid and concise.The whole machine adopts Mitsubishi PLC control and Mitsubishi optical fiber communication servo power system to ensure stable performance.":
      'रेजेनाटो के स्वतंत्र डिज़ाइन के साथ, समग्र संरचना मजबूत और संक्षिप्त है। स्थिर प्रदर्शन सुनिश्चित करने के लिए पूरी मशीन में मित्सुबिशी PLC नियंत्रण और मित्सुबिशी ऑप्टिकल फाइबर संचार सर्वो पावर सिस्टम का उपयोग किया गया है।',
    'The machine uses PLC control, fiber communication, full servo system and stable working performance.Touch screen control and parameters can be saved, it also can use the work sheet for production.':
      'यह मशीन PLC नियंत्रण, फाइबर संचार, पूर्ण सर्वो सिस्टम और स्थिर कार्य प्रदर्शन का उपयोग करती है। टच स्क्रीन नियंत्रण के साथ पैरामीटर सहेजे जा सकते हैं और उत्पादन के लिए वर्कशीट का उपयोग किया जा सकता है।',
    'The whole machine line is mainly used in the automatic intelligent production of new energy high-voltage wiring harness, the machine is made with module style, stable working performance and high quanlified rate.':
      'यह पूरी मशीन लाइन मुख्य रूप से न्यू एनर्जी हाई-वोल्टेज वायरिंग हार्नेस के स्वचालित इंटेलिजेंट उत्पादन में उपयोग की जाती है। यह मॉड्यूलर शैली, स्थिर प्रदर्शन और उच्च गुणवत्ता दर प्रदान करती है।',
    'The whole machine series automatic terminal crimping machine is a customizable multifunctional model. The platform is designed with up to 6 stations to meet the complex processing technology of automotive communication wire harness and new energy wire harness.':
      'यह ऑटोमैटिक टर्मिनल क्रिम्पिंग मशीन श्रृंखला एक अनुकूलन योग्य बहु-कार्यात्मक मॉडल है। ऑटोमोटिव संचार वायर हार्नेस और न्यू एनर्जी वायर हार्नेस की जटिल प्रोसेसिंग तकनीक को पूरा करने के लिए प्लेटफ़ॉर्म को 6 स्टेशनों तक डिज़ाइन किया गया है।',
    'Fully enclosed laying out, visual storage structure, safe and beautiful,Mature and stable cradle type paying off structure is adopted to ensure stability while ensuring high efficiency.':
      'पूर्णतः बंद लेआउट, विज़ुअल स्टोरेज संरचना, सुरक्षित और आकर्षक। उच्च दक्षता के साथ स्थिरता सुनिश्चित करने के लिए परिपक्व और स्थिर क्रैडल-प्रकार पे-ऑफ संरचना अपनाई गई है।',

    // Testimonials Texts
    "Regenato's automatic terminal crimping machine products are trustworthy. They give me a satisfactory price and service. I will continue to order their products.":
      'रेजेनाटो की ऑटोमैटिक टर्मिनल क्रिम्पिंग मशीनें भरोसेमंद हैं। उन्होंने मुझे संतोषजनक कीमत और सेवा दी। मैं उनके उत्पादों का ऑर्डर जारी रखूंगा।',
    "I am very surprised by the after-sales service of the automatic terminal crimping machine product. Even if I can't arrive at the scene for maintenance due to the distance problem, I can still patiently solve the problem for me through video. This is a very positive thing. Very good!":
      'मैं ऑटोमैटिक टर्मिनल क्रिम्पिंग मशीन की बिक्री-पश्चात सेवा से बहुत प्रभावित हूँ। दूरी के कारण मौके पर न आ पाने पर भी उन्होंने वीडियो के माध्यम से धैर्यपूर्वक मेरी समस्या का समाधान किया। बहुत बढ़िया!',
    'The flow operation in the full-automatic mode is excellent. I think the efficiency of the machine is very high, which exceeds my expectations. The customizable multi station machine combination meets my needs！':
      'फुल-ऑटोमैटिक मोड में कार्यप्रवाह उत्कृष्ट है। मशीन की दक्षता मेरी उम्मीदों से कहीं अधिक है। अनुकूलन योग्य मल्टी-स्टेशन संयोजन मेरी आवश्यकताओं को पूरा करता है!',
    'This is an enterprise with comprehensive wire harness production equipment. The types of machines are very comprehensive, which can cover all my production projects. At the same time, it also has good cost performance. I want to promote it on my twitter.':
      'यह व्यापक वायर हार्नेस उत्पादन उपकरणों वाला एक उत्कृष्ट उद्यम है। मशीनों की विविधता मेरे सभी प्रोजेक्ट्स को कवर करती है और इसका मूल्य-प्रदर्शन बहुत अच्छा है।',

    // Why Choose Us Descriptions
    'We have an annual output of more than 20000 intelligent assembly lines and various automatic and semi-automatic processing equipment for wire harnesses.':
      'हमारी वार्षिक उत्पादन क्षमता 20,000 से अधिक इंटेलिजेंट असेंबली लाइनों और विभिन्न स्वचालित व अर्ध-स्वचालित वायर हार्नेस उपकरणों की है।',
    'We have successively passed ISO9001, iso45001, ISO14001, iso50001, CE, TUV and other certifications, supported by advanced production equipment such as the automatic terminal crimping machine.':
      'हमने ISO9001, ISO45001, ISO14001, ISO50001, CE, TUV और अन्य अंतर्राष्ट्रीय प्रमाणपत्र प्राप्त किए हैं।',
    'It has successively established Changzhou intelligent wire harness terminal pressing complete equipment engineering technology research center, Changzhou Manufacturing innovation product certification, Jiangsu communication wire harness production intelligent set equipment engineering technology research center, and deep ploughing wire harness equipment highly intelligent and deep automation field.':
      'कंपनी ने चांगझोउ और जिआंगसु प्रांतीय इंटेलिजेंट वायर हार्नेस उपकरण इंजीनियरिंग प्रौद्योगिकी अनुसंधान केंद्र स्थापित किए हैं और गहन ऑटोमेशन क्षेत्र में अग्रणी है।',
    'The company has a global distribution, built an international sales network platform in Europe, North America, Southeast Asia, Africa and other regions, and set up branches and authorized general agents in South Korea, Vietnam, India, Spain, Italy, Russia, Poland, Iran, Türkiye, Brazil, Mexico and other countries.':
      'कंपनी का वैश्विक वितरण नेटवर्क यूरोप, उत्तरी अमेरिका, दक्षिण-पूर्व एशिया, अफ्रीका, भारत, मेक्सिको, कोरिया, वियतनाम, स्पेन और तुर्की सहित कई देशों में फैला है।',

    // About Page Paragraphs & Milestones
    'Competent Crimping Machinery Pvt. Ltd. is a large-scale wire harness manufacturer in China, a high-tech enterprise specializing in intelligent equipment. The company covers an area of 40,000 square meters with a building area of 45,000 square meters, with over 500 employees currently employed, including more than 300 technical personnel.':
      'जिआंगसु रेजेनाटो ऑटोमेशन इक्विपमेंट कं., लिमिटेड चीन में एक बड़े पैमाने की वायर हार्नेस उपकरण निर्माता और इंटेलिजेंट उपकरणों में विशेषज्ञता रखने वाला हाई-टेक उद्यम है। कंपनी 40,000 वर्ग मीटर क्षेत्र और 45,000 वर्ग मीटर निर्माण क्षेत्र में फैली है, जिसमें 300 से अधिक तकनीकी कर्मियों सहित 500+ कर्मचारी कार्यरत हैं।',
    'The company has successively passed ISO9001, ISO45001, ISO14001, ISO50001, CE and other international certifications, and holds over 100 invention patents, utility model patents, and design patents.':
      'कंपनी ने क्रमशः ISO9001, ISO45001, ISO14001, ISO50001, CE और अन्य अंतर्राष्ट्रीय प्रमाणपत्र प्राप्त किए हैं, और इसके पास 100 से अधिक आविष्कार, यूटिलिटी मॉडल और डिज़ाइन पेटेंट हैं।',
    'Development over the years has benefited from the strong support of various talents, which has propelled the company towards success. Digitization, intelligence, and internationalization provide a solid talent guarantee. Facing the New Century, the chairman of the company proposed to all employees to strive to create opportunities and challenges for development, continuously improving products and enhancing service quality, working together with global customers to create a better future!':
      'इन वर्षों में विभिन्न प्रतिभाओं के मजबूत समर्थन से कंपनी ने सफलता प्राप्त की है। डिजिटलीकरण, बुद्धिमत्ता और अंतर्राष्ट्रीयकरण एक मजबूत आधार प्रदान करते हैं। उत्पादों में निरंतर सुधार और सेवा गुणवत्ता बढ़ाकर हम वैश्विक ग्राहकों के साथ एक बेहतर भविष्य बनाने के लिए प्रतिबद्ध हैं।',
    'In 2001, Competent Crimping Machinery Pvt. Ltd. was established in Changzhou of Jiangsu Province, aimed at providing advanced automation wire harness processing equipment and integrated solutions instead of manual operation. Since its foundation, in the spirit of "quality is the life, reputation is the cornerstone of enterprise", we continue to develop and grow.':
      '2001 में, जिआंगसु प्रांत के चांगझोउ में जिआंगसु रेजेनाटो ऑटोमेशन इक्विपमेंट कं., लिमिटेड की स्थापना हुई, जिसका उद्देश्य उन्नत स्वचालित वायर हार्नेस प्रोसेसिंग उपकरण और एकीकृत समाधान प्रदान करना था।',
    'Since the very beginning till standing among the first rank of wire processing equipment industry, it took Regenato only few years. By 2007, company sales performance was annually increased by double amount, and industry reputation has been improved tremendously.':
      'शुरुआत के कुछ ही वर्षों में रेजेनाटो वायर प्रोसेसिंग उपकरण उद्योग के अग्रणी स्थान पर पहुँच गया। 2007 तक कंपनी की बिक्री में हर साल दोगुनी वृद्धि हुई।',
    'In 2010, Regenato embarked on a new stage of development and moved the factory to new address, consistently upholds the concept "innovation and customer success, intention to create, cast the brand". In the production process, we strictly implement ISO9001 international quality standard to pursuit the better quality and safety guarantee for our customers.':
      '2010 में, रेजेनाटो ने नए पते पर फ़ैक्टरी स्थानांतरित कर विकास के नए चरण में प्रवेश किया और ग्राहकों की सुरक्षा व गुणवत्ता के लिए ISO9001 मानक को सख्ती से लागू किया।',
    "Regenato always satisfies customer's demand and meet the market demands, setting up strategic alliance of technology and market. Regenato continuously enters and gains the market in some new industry and won numerous honors and patent certificate, including CE international quality system certificate, TUV certificate, provincial and municipal key technological enterprises title, as well as dozens of national patents.":
      'रेजेनाटो ने तकनीकी और बाजार गठबंधन स्थापित करते हुए CE, TUV प्रमाणपत्र और दर्जनों राष्ट्रीय पेटेंट अर्जित किए।',
    'Regenato provides automation system solutions and products for customers all over the world, we are committed to work with customers to establish long-term stable and mutual beneficial strategic partnership. For these years, our company has successfully obtained many international markets, such as Europe, America, Middle East, Southeast Asia and etc., in the meantime, we had set up a number of branch offices in Korea, Vietnam, India, Spain and other countries to supply a better after service for our customer.':
      'रेजेनाटो ने यूरोप, अमेरिका, मध्य पूर्व और दक्षिण-पूर्व एशिया के बाजारों में विस्तार किया तथा भारत, कोरिया, वियतनाम और स्पेन में शाखा कार्यालय स्थापित किए।',
    'In 2018, our company won the district annual scientific and technological innovation, quality and efficiency improvement awards, and the honorary title of district outstanding scientific and technological workers, the intelligent wiring harness equipment engineering technology center was established by the Municipal Science and Technology Bureau. The supporting programs such as the automatic stripping machine and terminal machine designed by our company have obtained the copyright certificate and the standard certification.':
      '2018 में, कंपनी को वैज्ञानिक एवं तकनीकी नवाचार पुरस्कार प्राप्त हुए और नगरपालिका विज्ञान एवं प्रौद्योगिकी ब्यूरो द्वारा इंटेलिजेंट वायरिंग हार्नेस उपकरण इंजीनियरिंग प्रौद्योगिकी केंद्र की स्थापना की गई।',
    'In 2021, the independently developed and innovated FAKRA high-end automated intelligent complete processing line series products won the first prize of the Changzhou Innovation and Entrepreneurship Competition, and the Jiangsu Province Communication Wire Harness Production Intelligent Complete Equipment Engineering Technology Research Center was established. With 60 acres of new workshops and a total investment of 350 million yuan, Regenato continues to advance toward high speed and high quality.':
      '2021 में, स्व-विकसित FAKRA हाई-एंड स्वचालित प्रोसेसिंग लाइन ने चांगझोउ नवाचार प्रतियोगिता में प्रथम पुरस्कार जीता और 350 मिलियन युआन के निवेश से 60 एकड़ की नई कार्यशाला स्थापित की गई।',
    'In 2022, Regenato stood out with its strong technical force and industry-leading research and development strength, recognized as the first major machine in Jiangsu Province and a 2022 national specialized, refined, and innovative "little giant" enterprise, promoting the development of the global wire harness industry toward digital and intelligent manufacturing.':
      '2022 में, रेजेनाटो को जिआंगसु प्रांत में पहली प्रमुख मशीन और राष्ट्रीय विशिष्ट, परिष्कृत एवं नवोन्मेषी "लिटिल जाइंट" उद्यम के रूप में मान्यता मिली।',

    // Contact Page Extra
    'Competent Crimping Machinery Pvt. Ltd.': 'जिआंगसु रेजेनाटो ऑटोमेशन इक्विपमेंट कं., लिमिटेड',
    'We have exclusive agents in Russia, Korea, Czech Republic, Egypt, etc. If you require the detailed contact information of our agents, please contact us for further details.':
      'रूस, कोरिया, चेक गणराज्य, मिस्र आदि देशों में हमारे विशेष एजेंट हैं। अधिक जानकारी के लिए कृपया हमसे संपर्क करें।',
    'Address:': 'पता:',
    'Telephone:': 'टेलीफोन:',
    'Email:': 'ईमेल:',

    // About Page
    About: 'हमारे बारे में',
    'Specializing in the ': 'वायर हार्नेस इंटेलिजेंट ऑटोमेशन उपकरण के ',
    'production of wire harness': 'उत्पादन में विशेषज्ञता',
    ' intelligent automation equipment': '',
    'It has obtained more than 60 invention patents.': 'इसने 60 से अधिक आविष्कार पेटेंट प्राप्त किए हैं।',
    'It has more than 100 utility model patents, and more than 100 appearance model patents.':
      'इसके पास 100 से अधिक यूटिलिटी मॉडल पेटेंट और 100 से अधिक डिज़ाइन पेटेंट हैं।',
    'It has 500+ employees, has a mature design and management team.':
      'इसमें 500+ कर्मचारी और एक परिपक्व डिज़ाइन व प्रबंधन टीम है।',
    'Auxiliary equipment': 'सहायक उपकरण',
    'Machining workshop': 'मशीनिंग कार्यशाला',
    'Automation workshop': 'ऑटोमेशन कार्यशाला',
    'Non standard machine shop': 'नॉन-स्टैंडर्ड मशीन शॉप',
    'Learn More About The Company': 'कंपनी के बारे में अधिक जानें',
    'Development History': 'विकास इतिहास',
    'Our Honor': 'हमारा सम्मान',

    // Products Page
    'Products Center': 'उत्पाद केंद्र',
    'Product category': 'उत्पाद श्रेणी',
    'All Products': 'सभी उत्पाद',
    'Immediately consult': 'तुरंत परामर्श करें',
    'Inquire Now': 'अभी पूछताछ करें',
    'Product Detail': 'उत्पाद विवरण',
    Introduction: 'परिचय',
    Features: 'विशेषताएँ',
    'Technical Parameters': 'तकनीकी पैरामीटर',
    'Related Products': 'संबंधित उत्पाद',
    FAQs: 'सामान्य प्रश्न',
    'Recent News': 'हाल के समाचार',
    'Your location:': 'आपका स्थान:',

    // News Page
    'All news': 'सभी समाचार',
    'Key Takeaways': 'मुख्य बिंदु',
    'Related products': 'संबंधित उत्पाद',
    'Related news': 'संबंधित समाचार',
    'I want to comment': 'मैं टिप्पणी करना चाहता हूँ',
    'Submit Comment': 'टिप्पणी सबमिट करें',

    // FAQ Page
    'How to doing the after service?': 'बिक्री-पश्चात सेवा कैसे की जाती है?',
    'Direct access to BZW Machinery specialists': 'BZW मशीनरी विशेषज्ञों तक सीधी पहुँच',
    'Free telephone support all the time': 'हर समय निःशुल्क टेलीफोन सहायता',
    'Assist your workers in performing adjustment': 'समायोजन करने में आपके कर्मचारियों की सहायता',
    'Remote access for very efficient trouble shooting': 'त्वरित समस्या समाधान के लिए रिमोट एक्सेस',
    'Fast reaction time for on-site repair': 'ऑन-साइट मरम्मत के लिए तेज़ प्रतिक्रिया समय',
    'Breakdown plan with guaranteed reaction times': 'गारंटीड प्रतिक्रिया समय के साथ ब्रेकडाउन प्लान',
    'What machines does the company mainly produce ?': 'कंपनी मुख्य रूप से कौन सी मशीनें बनाती है?',
    'We mainly produce machines for wire harness processing.':
      'हम मुख्य रूप से वायर हार्नेस प्रोसेसिंग के लिए मशीनें बनाते हैं।',
    'What are the main functions of your wire harness processing machine?':
      'आपकी वायर हार्नेस प्रोसेसिंग मशीन के मुख्य कार्य क्या हैं?',
    'Our machine can complete cutting, peeling, crimping, soldering, etc. (for more functions, please pay attention to the specific model)':
      'हमारी मशीन कटिंग, पीलिंग, क्रिम्पिंग, सोल्डरिंग आदि कार्य पूरा कर सकती है (अधिक कार्यों के लिए कृपया विशिष्ट मॉडल देखें)।',
    'What is the packing of the delivery?': 'डिलीवरी की पैकिंग कैसी होती है?',
    'Wooden packing': 'लकड़ी की पैकिंग (वुडन पैकिंग)',
    'How many container we need for this machine ?': 'इस मशीन के लिए हमें कितने कंटेनर की आवश्यकता होगी?',
    'According different machine size.': 'विभिन्न मशीन आकार के अनुसार।',

    // Contact Page
    'CONTACT US': 'संपर्क करें',
    'Find Us on Social Media': 'सोशल मीडिया पर हमसे जुड़ें',
    'Our Global Offices': 'हमारे वैश्विक कार्यालय',
    Contact: 'संपर्क',
    Email: 'ईमेल',
    Address: 'पता',
    'For prompt quotation support and after-sales services, please contact':
      'त्वरित कोटेशन सहायता और बिक्री-पश्चात सेवाओं के लिए कृपया संपर्क करें',
    'For business inquiries, please email us and kindly include your company name and country. We will reply as soon as possible.':
      'व्यावसायिक पूछताछ के लिए, कृपया हमें ईमेल करें और अपनी कंपनी का नाम व देश अवश्य लिखें। हम शीघ्र उत्तर देंगे।',
    'We are currently seeking general agents in India, Germany and Türkiye. Please contact us:':
      'हम वर्तमान में भारत, जर्मनी और तुर्की में सामान्य एजेंटों की तलाश कर रहे हैं। कृपया संपर्क करें:',
  },
  es: {
    Home: 'Inicio',
    'About Us': 'Sobre Nosotros',
    Products: 'Productos',
    News: 'Noticias',
    FAQ: 'Preguntas',
    'Contact Us': 'Contacto',
    'Product Search': 'Buscar producto',
    'Consult Now': 'Consultar ahora',
    'Read More': 'Leer más',
    Submit: 'Enviar',
    'Why Choose Us': 'Por qué elegirnos',
    'News Center': 'Centro de noticias',
  },
  fr: {
    Home: 'Accueil',
    'About Us': 'À propos',
    Products: 'Produits',
    News: 'Actualités',
    FAQ: 'FAQ',
    'Contact Us': 'Contact',
    'Product Search': 'Rechercher un produit',
    'Consult Now': 'Consulter',
    'Read More': 'Lire la suite',
    Submit: 'Envoyer',
    'Why Choose Us': 'Pourquoi nous choisir',
    'News Center': 'Centre d’actualités',
  },
  de: {
    Home: 'Startseite',
    'About Us': 'Über uns',
    Products: 'Produkte',
    News: 'Nachrichten',
    FAQ: 'FAQ',
    'Contact Us': 'Kontakt',
    'Product Search': 'Produktsuche',
    'Consult Now': 'Jetzt anfragen',
    'Read More': 'Mehr lesen',
    Submit: 'Absenden',
    'Why Choose Us': 'Warum wir',
    'News Center': 'Nachrichtenzentrum',
  },
  pt: {
    Home: 'Início',
    'About Us': 'Sobre Nós',
    Products: 'Produtos',
    News: 'Notícias',
    FAQ: 'FAQ',
    'Contact Us': 'Contato',
    'Product Search': 'Pesquisar produto',
    'Consult Now': 'Consultar agora',
    'Read More': 'Leia mais',
    Submit: 'Enviar',
  },
  ru: {
    Home: 'Главная',
    'About Us': 'О нас',
    Products: 'Продукция',
    News: 'Новости',
    FAQ: 'FAQ',
    'Contact Us': 'Контакты',
    'Product Search': 'Поиск продукта',
    'Consult Now': 'Консультация',
    'Read More': 'Подробнее',
    Submit: 'Отправить',
  },
  ko: {
    Home: '홈',
    'About Us': '회사소개',
    Products: '제품',
    News: '뉴스',
    FAQ: '자주 묻는 질문',
    'Contact Us': '문의하기',
    'Product Search': '제품 검색',
    'Consult Now': '상담하기',
    'Read More': '더 보기',
    Submit: '제출',
  },
  tr: {
    Home: 'Ana Sayfa',
    'About Us': 'Hakkımızda',
    Products: 'Ürünler',
    News: 'Haberler',
    FAQ: 'SSS',
    'Contact Us': 'İletişim',
    'Product Search': 'Ürün Ara',
    'Consult Now': 'Şimdi Danış',
    'Read More': 'Devamını Oku',
    Submit: 'Gönder',
  },
  ar: {
    Home: 'الرئيسية',
    'About Us': 'من نحن',
    Products: 'المنتجات',
    News: 'الأخبار',
    FAQ: 'الأسئلة الشائعة',
    'Contact Us': 'اتصل بنا',
    'Product Search': 'البحث عن منتج',
    'Consult Now': 'استشر الآن',
    'Read More': 'اقرأ المزيد',
    Submit: 'إرسال',
  },
  vi: {
    Home: 'Trang chủ',
    'About Us': 'Về chúng tôi',
    Products: 'Sản phẩm',
    News: 'Tin tức',
    FAQ: 'Hỏi đáp',
    'Contact Us': 'Liên hệ',
    'Product Search': 'Tìm kiếm sản phẩm',
    'Consult Now': 'Tư vấn ngay',
    'Read More': 'Xem thêm',
    Submit: 'Gửi',
  },
  nl: {
    Home: 'Home',
    'About Us': 'Over ons',
    Products: 'Producten',
    News: 'Nieuws',
    FAQ: 'FAQ',
    'Contact Us': 'Contact',
    'Product Search': 'Product zoeken',
    'Consult Now': 'Nu raadplegen',
    'Read More': 'Lees meer',
    Submit: 'Verzenden',
  },
};

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = (key) => {
    const dict = TRANSLATIONS[lang];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

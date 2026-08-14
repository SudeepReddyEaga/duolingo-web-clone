from sqlalchemy.orm import Session
from app.db.database import engine, Base, SessionLocal
from app.models.course import Course, Unit, Skill, Lesson, Exercise
from app.models.user import User, UserSkillProgress, UserLessonProgress, DailyActivity
from app.core.security import get_password_hash
import json
from datetime import date, datetime

def seed_data():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    # 1. Create Users
    learner = User(
        username="learner",
        email="learner@example.com",
        display_name="Learner",
        hashed_password=get_password_hash("password"),
        streak=1,
        total_xp=50,
        hearts=5,
        gems=500,
        created_at=datetime(2023, 12, 1, 10, 0, 0)
    )
    db.add(learner)

    db.add(User(username="Alex", email="alex@example.com", display_name="Alex", hashed_password=get_password_hash("pass"), total_xp=2340, streak=45))
    db.add(User(username="Maya", email="maya@example.com", display_name="Maya", hashed_password=get_password_hash("pass"), total_xp=2100, streak=32))
    db.add(User(username="Emma", email="emma@example.com", display_name="Emma", hashed_password=get_password_hash("pass"), total_xp=850, streak=12))
    db.commit()

    # Helper function to create 5 exercises for a lesson
    def add_exercises(lesson_id, ex_data):
        exercises = []
        for idx, item in enumerate(ex_data, start=1):
            exercises.append(
                Exercise(
                    lesson_id=lesson_id,
                    type=item["type"],
                    question=item["question"],
                    correct_answer=item["correct_answer"],
                    options=item.get("options"),
                    order_index=idx,
                    xp_value=item.get("xp_value", 3)
                )
            )
        db.add_all(exercises)

    # -------------------------------------------------------------
    # 2. SPANISH COURSE (es)
    # -------------------------------------------------------------
    c_es = Course(title="Spanish", description="Learn Spanish from English", language_pair="es")
    db.add(c_es)
    db.commit()

    u_es_1 = Unit(course_id=c_es.id, title="Unit 1: Basics", description="Greetings and basic vocabulary", order=1)
    u_es_2 = Unit(course_id=c_es.id, title="Unit 2: Food & Drinks", description="Everyday food items and dining", order=2)
    db.add_all([u_es_1, u_es_2])
    db.commit()

    s_es_1 = Skill(unit_id=u_es_1.id, title="Greetings", icon="👋", order=1)
    s_es_2 = Skill(unit_id=u_es_1.id, title="Introductions", icon="🗣️", order=2)
    s_es_3 = Skill(unit_id=u_es_2.id, title="Food", icon="🍎", order=1)
    s_es_4 = Skill(unit_id=u_es_2.id, title="Drinks", icon="🥛", order=2)
    db.add_all([s_es_1, s_es_2, s_es_3, s_es_4])
    db.commit()

    l_es_1 = Lesson(skill_id=s_es_1.id, title="Greetings Lesson 1", xp_reward=10, order=1)
    l_es_2 = Lesson(skill_id=s_es_2.id, title="Introductions Lesson 1", xp_reward=10, order=1)
    l_es_3 = Lesson(skill_id=s_es_3.id, title="Food Lesson 1", xp_reward=10, order=1)
    l_es_4 = Lesson(skill_id=s_es_4.id, title="Drinks Lesson 1", xp_reward=10, order=1)
    db.add_all([l_es_1, l_es_2, l_es_3, l_es_4])
    db.commit()

    add_exercises(l_es_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Hello'?", "correct_answer": "Hola", "options": ["Hola", "Adiós", "Gracias", "Por favor"]},
        {"type": "TRANSLATE", "question": "Translate 'Good morning'", "correct_answer": "Buenos días"},
        {"type": "WORD_BANK", "question": "Translate 'Thank you very much'", "correct_answer": "Muchas gracias", "options": ["Muchas", "Gracias", "Hola", "Adiós", "Por"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: Yo ____ (speak) español", "correct_answer": "hablo", "options": ["hablo", "hablas", "habla", "hablamas"]},
        {"type": "TRANSLATE", "question": "Translate 'See you later'", "correct_answer": "Hasta luego"}
    ])

    add_exercises(l_es_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Translate 'My name is...'", "correct_answer": "Me llamo", "options": ["Me llamo", "Hola", "Gracias", "Mucho gusto"]},
        {"type": "TRANSLATE", "question": "Translate 'Nice to meet you'", "correct_answer": "Mucho gusto"},
        {"type": "WORD_BANK", "question": "Translate 'Where are you from?'", "correct_answer": "De dónde eres", "options": ["De", "dónde", "eres", "Hola", "Gracias"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which means 'I am from Spain'?", "correct_answer": "Soy de España", "options": ["Soy de España", "Me llamo España", "Buenas noches", "Hasta luego"]},
        {"type": "TRANSLATE", "question": "Translate 'What is your name?'", "correct_answer": "Cómo te llamas"}
    ])

    add_exercises(l_es_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Apple'?", "correct_answer": "Manzana", "options": ["Manzana", "Pan", "Agua", "Leche"]},
        {"type": "TRANSLATE", "question": "Translate 'I eat bread'", "correct_answer": "Como pan"},
        {"type": "WORD_BANK", "question": "Translate 'The delicious food'", "correct_answer": "La comida deliciosa", "options": ["La", "comida", "deliciosa", "Hola", "Pan"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Cheese'?", "correct_answer": "Queso", "options": ["Queso", "Vino", "Arroz", "Pollo"]},
        {"type": "TRANSLATE", "question": "Translate 'I want chicken'", "correct_answer": "Quiero pollo"}
    ])

    add_exercises(l_es_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Water'?", "correct_answer": "Agua", "options": ["Agua", "Vino", "Jugo", "Cerveza"]},
        {"type": "TRANSLATE", "question": "Translate 'I drink milk'", "correct_answer": "Bebo leche"},
        {"type": "WORD_BANK", "question": "Translate 'Orange juice'", "correct_answer": "Jugo de naranja", "options": ["Jugo", "de", "naranja", "Agua", "Leche"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Coffee'?", "correct_answer": "Café", "options": ["Café", "Té", "Agua", "Vino"]},
        {"type": "TRANSLATE", "question": "Translate 'A cup of tea'", "correct_answer": "Una taza de té"}
    ])

    # -------------------------------------------------------------
    # 3. ENGLISH COURSE (en)
    # -------------------------------------------------------------
    c_en = Course(title="English", description="Learn English conversation and vocabulary", language_pair="en")
    db.add(c_en)
    db.commit()

    u_en_1 = Unit(course_id=c_en.id, title="Unit 1: Foundations", description="Basic greetings and common phrases", order=1)
    u_en_2 = Unit(course_id=c_en.id, title="Unit 2: Travel & Family", description="Navigating travel and talking about family", order=2)
    db.add_all([u_en_1, u_en_2])
    db.commit()

    s_en_1 = Skill(unit_id=u_en_1.id, title="Basics", icon="🔤", order=1)
    s_en_2 = Skill(unit_id=u_en_1.id, title="Daily Words", icon="💬", order=2)
    s_en_3 = Skill(unit_id=u_en_2.id, title="Travel", icon="✈️", order=1)
    s_en_4 = Skill(unit_id=u_en_2.id, title="Family", icon="👨‍👩‍👧", order=2)
    db.add_all([s_en_1, s_en_2, s_en_3, s_en_4])
    db.commit()

    l_en_1 = Lesson(skill_id=s_en_1.id, title="Basics Lesson 1", xp_reward=10, order=1)
    l_en_2 = Lesson(skill_id=s_en_2.id, title="Daily Words Lesson 1", xp_reward=10, order=1)
    l_en_3 = Lesson(skill_id=s_en_3.id, title="Travel Lesson 1", xp_reward=10, order=1)
    l_en_4 = Lesson(skill_id=s_en_4.id, title="Family Lesson 1", xp_reward=10, order=1)
    db.add_all([l_en_1, l_en_2, l_en_3, l_en_4])
    db.commit()

    add_exercises(l_en_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these is a standard greeting?", "correct_answer": "Hello", "options": ["Hello", "Car", "Tree", "Apple"]},
        {"type": "TRANSLATE", "question": "Translate 'Good morning'", "correct_answer": "Good morning"},
        {"type": "WORD_BANK", "question": "Assemble 'How are you?'", "correct_answer": "How are you", "options": ["How", "are", "you", "Hello", "Yes"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: I ____ (be) a student", "correct_answer": "am", "options": ["am", "is", "are", "be"]},
        {"type": "TRANSLATE", "question": "Translate 'Nice to meet you'", "correct_answer": "Nice to meet you"}
    ])

    add_exercises(l_en_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Water'?", "correct_answer": "Water", "options": ["Water", "Food", "Book", "Chair"]},
        {"type": "TRANSLATE", "question": "Translate 'I need help'", "correct_answer": "I need help"},
        {"type": "WORD_BANK", "question": "Assemble 'Where is the room?'", "correct_answer": "Where is the room", "options": ["Where", "is", "the", "room", "Hello"]},
        {"type": "MULTIPLE_CHOICE", "question": "Select 'See you tomorrow'", "correct_answer": "See you tomorrow", "options": ["See you tomorrow", "Good night", "Hello", "Thank you"]},
        {"type": "TRANSLATE", "question": "Translate 'Have a good day'", "correct_answer": "Have a good day"}
    ])

    add_exercises(l_en_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Airplane'?", "correct_answer": "Airplane", "options": ["Airplane", "Hotel", "Passport", "Ticket"]},
        {"type": "TRANSLATE", "question": "Translate 'Where is my passport?'", "correct_answer": "Where is my passport?"},
        {"type": "WORD_BANK", "question": "Assemble 'I would like a hotel room'", "correct_answer": "I would like a hotel room", "options": ["I", "would", "like", "a", "hotel", "room"]},
        {"type": "MULTIPLE_CHOICE", "question": "Select 'Train station'", "correct_answer": "Train station", "options": ["Train station", "Airport", "Taxi", "Bus"]},
        {"type": "TRANSLATE", "question": "Translate 'Enjoy your trip'", "correct_answer": "Enjoy your trip"}
    ])

    add_exercises(l_en_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Mother'?", "correct_answer": "Mother", "options": ["Mother", "Father", "Sister", "Brother"]},
        {"type": "TRANSLATE", "question": "Translate 'This is my family'", "correct_answer": "This is my family"},
        {"type": "WORD_BANK", "question": "Assemble 'I love my sister'", "correct_answer": "I love my sister", "options": ["I", "love", "my", "sister", "brother"]},
        {"type": "MULTIPLE_CHOICE", "question": "Select 'Grandfather'", "correct_answer": "Grandfather", "options": ["Grandfather", "Grandmother", "Uncle", "Aunt"]},
        {"type": "TRANSLATE", "question": "Translate 'My brother is student'", "correct_answer": "My brother is a student"}
    ])

    # -------------------------------------------------------------
    # 4. HINDI COURSE (hi)
    # -------------------------------------------------------------
    c_hi = Course(title="Hindi", description="Learn Hindi (हिंदी) step by step", language_pair="hi")
    db.add(c_hi)
    db.commit()

    u_hi_1 = Unit(course_id=c_hi.id, title="Unit 1: वर्णमाला और मूल बातें", description="Basic Hindi greetings and introductions", order=1)
    u_hi_2 = Unit(course_id=c_hi.id, title="Unit 2: भोजन और यात्रा", description="Food items and travel in Hindi", order=2)
    db.add_all([u_hi_1, u_hi_2])
    db.commit()

    s_hi_1 = Skill(unit_id=u_hi_1.id, title="नमस्ते (Greetings)", icon="🙏", order=1)
    s_hi_2 = Skill(unit_id=u_hi_1.id, title="परिचय (Introductions)", icon="🗣️", order=2)
    s_hi_3 = Skill(unit_id=u_hi_2.id, title="खाना (Food)", icon="🍛", order=1)
    s_hi_4 = Skill(unit_id=u_hi_2.id, title="यात्रा (Travel)", icon="🛺", order=2)
    db.add_all([s_hi_1, s_hi_2, s_hi_3, s_hi_4])
    db.commit()

    l_hi_1 = Lesson(skill_id=s_hi_1.id, title="नमस्ते Lesson 1", xp_reward=10, order=1)
    l_hi_2 = Lesson(skill_id=s_hi_2.id, title="परिचय Lesson 1", xp_reward=10, order=1)
    l_hi_3 = Lesson(skill_id=s_hi_3.id, title="खाना Lesson 1", xp_reward=10, order=1)
    l_hi_4 = Lesson(skill_id=s_hi_4.id, title="यात्रा Lesson 1", xp_reward=10, order=1)
    db.add_all([l_hi_1, l_hi_2, l_hi_3, l_hi_4])
    db.commit()

    add_exercises(l_hi_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Hello / Greetings' in Hindi?", "correct_answer": "Namaste / नमस्ते", "options": ["Namaste / नमस्ते", "Dhanyavaad / धन्यवाद", "Haan / हाँ", "Nahin / नहीं"]},
        {"type": "TRANSLATE", "question": "Translate 'Thank you' in Hindi", "correct_answer": "Dhanyavaad / Dhanyavad / धन्यवाद"},
        {"type": "WORD_BANK", "question": "Translate 'How are you?' in Hindi", "correct_answer": "आप कैसे हैं", "options": ["आप", "कैसे", "हैं", "नमस्ते", "हाँ"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: ____ (Greetings) aap kaise hain?", "correct_answer": "Namaste", "options": ["Namaste", "Dhanyavaad", "Haan", "Alvida"]},
        {"type": "TRANSLATE", "question": "Translate 'Goodbye' in Hindi", "correct_answer": "Alvida / अलविदा"}
    ])

    add_exercises(l_hi_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Translate 'My name is...'", "correct_answer": "Mera naam hai / मेरा नाम है", "options": ["Mera naam hai / मेरा नाम है", "Namaste / नमस्ते", "Dhanyavaad / धन्यवाद", "Haan / हाँ"]},
        {"type": "TRANSLATE", "question": "Translate 'I am happy'", "correct_answer": "Main khush hoon / Main khush hu / मैं खुश हूँ"},
        {"type": "WORD_BANK", "question": "Assemble 'What is your name?'", "correct_answer": "आपका नाम क्या है", "options": ["आपका", "नाम", "क्या", "है", "नमस्ते"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which means 'Where do you live?'", "correct_answer": "Aap kahan rahte hain / आप कहाँ रहते हैं", "options": ["Aap kahan rahte hain / आप कहाँ रहते हैं", "Namaste / नमस्ते", "Alvida / अलविदा", "Haan / हाँ"]},
        {"type": "TRANSLATE", "question": "Translate 'See you again'", "correct_answer": "Phir milenge / फिर मिलेंगे"}
    ])

    add_exercises(l_hi_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Water' in Hindi?", "correct_answer": "Paani / पानी", "options": ["Paani / पानी", "Khana / खाना", "Doodh / दूध", "Chaai / चाय"]},
        {"type": "TRANSLATE", "question": "Translate 'I drink water'", "correct_answer": "Main paani peeta hoon / Main pani pita hu / मैं पानी पीता हूँ"},
        {"type": "WORD_BANK", "question": "Assemble 'Give me food'", "correct_answer": "मुझे खाना दो", "options": ["मुझे", "खाना", "दो", "पानी", "चाय"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Tea' in Hindi?", "correct_answer": "Chaai / चाय", "options": ["Chaai / चाय", "Coffee / कॉफी", "Paani / पानी", "Doodh / दूध"]},
        {"type": "TRANSLATE", "question": "Translate 'Food is tasty'", "correct_answer": "Khana swadisht hai / Khana tasty hai / खाना स्वादिष्ट है"}
    ])

    add_exercises(l_hi_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Road / Way' in Hindi?", "correct_answer": "Raasta / रास्ता", "options": ["Raasta / रास्ता", "Gaadi / गाड़ी", "Ghar / घर", "Shahar / शहर"]},
        {"type": "TRANSLATE", "question": "Translate 'Where is the station?'", "correct_answer": "Station kahan hai / स्टेशन कहाँ है"},
        {"type": "WORD_BANK", "question": "Assemble 'I want to go'", "correct_answer": "मैं जाना चाहता हूँ", "options": ["मैं", "जाना", "चाहता", "हूँ", "घर"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'House' in Hindi?", "correct_answer": "Ghar / घर", "options": ["Ghar / घर", "Dukaan / दुकान", "Sadak / सड़क", "Shahar / शहर"]},
        {"type": "TRANSLATE", "question": "Translate 'Happy journey'", "correct_answer": "Shubh yatra / शुभ यात्रा"}
    ])

    # -------------------------------------------------------------
    # 5. TELUGU COURSE (te)
    # -------------------------------------------------------------
    c_te = Course(title="Telugu", description="Learn Telugu (తెలుగు) language easily", language_pair="te")
    db.add(c_te)
    db.commit()

    u_te_1 = Unit(course_id=c_te.id, title="Unit 1: మూలాలు (Foundations)", description="Basic Telugu greetings and words", order=1)
    u_te_2 = Unit(course_id=c_te.id, title="Unit 2: ఆహారం మరియు ప్రయాణం (Food & Travel)", description="Food items and travel phrases in Telugu", order=2)
    db.add_all([u_te_1, u_te_2])
    db.commit()

    s_te_1 = Skill(unit_id=u_te_1.id, title="నమస్కారం (Greetings)", icon="🙏", order=1)
    s_te_2 = Skill(unit_id=u_te_1.id, title="పరిచయం (Introductions)", icon="🗣️", order=2)
    s_te_3 = Skill(unit_id=u_te_2.id, title="ఆహారం (Food)", icon="🪔", order=1)
    s_te_4 = Skill(unit_id=u_te_2.id, title="ప్రయాణం (Travel)", icon="🚲", order=2)
    db.add_all([s_te_1, s_te_2, s_te_3, s_te_4])
    db.commit()

    l_te_1 = Lesson(skill_id=s_te_1.id, title="నమస్కారం Lesson 1", xp_reward=10, order=1)
    l_te_2 = Lesson(skill_id=s_te_2.id, title="పరిచయం Lesson 1", xp_reward=10, order=1)
    l_te_3 = Lesson(skill_id=s_te_3.id, title="ఆహారం Lesson 1", xp_reward=10, order=1)
    l_te_4 = Lesson(skill_id=s_te_4.id, title="ప్రయాణం Lesson 1", xp_reward=10, order=1)
    db.add_all([l_te_1, l_te_2, l_te_3, l_te_4])
    db.commit()

    add_exercises(l_te_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Hello / Greetings' in Telugu?", "correct_answer": "Namaskaram / నమస్కారం", "options": ["Namaskaram / నమస్కారం", "Dhanyavaadalu / ధన్యవాదాలు", "Avunu / అవును", "Kaadu / కాదు"]},
        {"type": "TRANSLATE", "question": "Translate 'Thank you' in Telugu", "correct_answer": "Dhanyavaadalu / Dhanyavadalu / ధన్యవాదాలు"},
        {"type": "WORD_BANK", "question": "Translate 'How are you?' in Telugu", "correct_answer": "మీరు ఎలా ఉన్నారు", "options": ["మీరు", "ఎలా", "ఉన్నారు", "నమస్కారం", "అవును"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: ____ (Greetings) meeru ela unnaru?", "correct_answer": "Namaskaram", "options": ["Namaskaram", "Dhanyavaadalu", "Avunu", "Kaadu"]},
        {"type": "TRANSLATE", "question": "Translate 'Welcome' in Telugu", "correct_answer": "Swagatam / Swagatham / స్వాగతం"}
    ])

    add_exercises(l_te_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Translate 'My name is...'", "correct_answer": "Naa peru / నా పేరు", "options": ["Naa peru / నా పేరు", "Namaskaram / నమస్కారం", "Dhanyavaadalu / ధన్యవాదాలు", "Avunu / అవును"]},
        {"type": "TRANSLATE", "question": "Translate 'Good morning' in Telugu", "correct_answer": "Shubhodayam / శుభోదయం"},
        {"type": "WORD_BANK", "question": "Assemble 'What is your name?'", "correct_answer": "మీ పేరు ఏమిటి", "options": ["మీ", "పేరు", "ఏమిటి", "నమస్కారం", "అవును"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Water' in Telugu?", "correct_answer": "Neellu / నీళ్ళు", "options": ["Neellu / నీళ్ళు", "Annam / అన్నం", "Paalu / పాలు", "Namaskaram / నమస్కారం"]},
        {"type": "TRANSLATE", "question": "Translate 'See you later' in Telugu", "correct_answer": "Malli kaluddam / మళ్ళీ కలుద్దాం"}
    ])

    add_exercises(l_te_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Food / Rice' in Telugu?", "correct_answer": "Annam / అన్నం", "options": ["Annam / అన్నం", "Neellu / నీళ్ళు", "Paalu / పాలు", "Tea / టీ"]},
        {"type": "TRANSLATE", "question": "Translate 'I want food'", "correct_answer": "Naaku annam kaavali / నాకు అన్నం కావాలి"},
        {"type": "WORD_BANK", "question": "Assemble 'Give me water'", "correct_answer": "నాకు నీళ్ళు ఇవ్వండి", "options": ["నాకు", "నీళ్ళు", "ఇవ్వండి", "అన్నం", "టీ"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Milk' in Telugu?", "correct_answer": "Paalu / పాలు", "options": ["Paalu / పాలు", "Neellu / నీళ్ళు", "Annam / అన్నం", "Pandlu / పండ్లు"]},
        {"type": "TRANSLATE", "question": "Translate 'Food is good'", "correct_answer": "Aaharam baagundi / ఆహారం బాగుంది"}
    ])

    add_exercises(l_te_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'House' in Telugu?", "correct_answer": "Illu / ఇల్లు", "options": ["Illu / ఇల్లు", "Ooru / ఊరు", "Baata / బాట", "Bandi / బండి"]},
        {"type": "TRANSLATE", "question": "Translate 'Where is the bus?'", "correct_answer": "Bus ekkada undi / బస్సు ఎక్కడ ఉంది"},
        {"type": "WORD_BANK", "question": "Assemble 'I am going home'", "correct_answer": "నేను ఇంటికి వెళ్తున్నాను", "options": ["నేను", "ఇంటికి", "వెళ్తున్నాను", "ఊరు", "బస్సు"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Village / Town' in Telugu?", "correct_answer": "Ooru / ఊరు", "options": ["Ooru / ఊరు", "Illu / ఇల్లు", "Bandi / బండి", "Daari / దారి"]},
        {"type": "TRANSLATE", "question": "Translate 'Happy journey' in Telugu", "correct_answer": "Shubha prayaanam / శుభ ప్రయాణం"}
    ])

    # -------------------------------------------------------------
    # 6. FRENCH COURSE (fr)
    # -------------------------------------------------------------
    c_fr = Course(title="French", description="Learn French language & conversation", language_pair="fr")
    db.add(c_fr)
    db.commit()

    u_fr_1 = Unit(course_id=c_fr.id, title="Unit 1: Les Bases", description="Basic French greetings and etiquette", order=1)
    u_fr_2 = Unit(course_id=c_fr.id, title="Unit 2: Nourriture & Famille", description="Dining and family vocabulary in French", order=2)
    db.add_all([u_fr_1, u_fr_2])
    db.commit()

    s_fr_1 = Skill(unit_id=u_fr_1.id, title="Salutations", icon="🥐", order=1)
    s_fr_2 = Skill(unit_id=u_fr_1.id, title="Base Phrases", icon="🗣️", order=2)
    s_fr_3 = Skill(unit_id=u_fr_2.id, title="Nourriture", icon="🥖", order=1)
    s_fr_4 = Skill(unit_id=u_fr_2.id, title="Famille", icon="👨‍👩‍👧", order=2)
    db.add_all([s_fr_1, s_fr_2, s_fr_3, s_fr_4])
    db.commit()

    l_fr_1 = Lesson(skill_id=s_fr_1.id, title="Salutations 1", xp_reward=10, order=1)
    l_fr_2 = Lesson(skill_id=s_fr_2.id, title="Base Phrases 1", xp_reward=10, order=1)
    l_fr_3 = Lesson(skill_id=s_fr_3.id, title="Nourriture 1", xp_reward=10, order=1)
    l_fr_4 = Lesson(skill_id=s_fr_4.id, title="Famille 1", xp_reward=10, order=1)
    db.add_all([l_fr_1, l_fr_2, l_fr_3, l_fr_4])
    db.commit()

    add_exercises(l_fr_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Hello' in French?", "correct_answer": "Bonjour", "options": ["Bonjour", "Merci", "Au revoir", "Oui"]},
        {"type": "TRANSLATE", "question": "Translate 'Thank you very much'", "correct_answer": "Merci beaucoup"},
        {"type": "WORD_BANK", "question": "Assemble 'Good evening'", "correct_answer": "Bonsoir tout le monde", "options": ["Bonsoir", "tout", "le", "monde", "Oui"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: ____ (Good day) monsieur", "correct_answer": "Bonjour", "options": ["Bonjour", "Merci", "Non", "Salut"]},
        {"type": "TRANSLATE", "question": "Translate 'Goodbye'", "correct_answer": "Au revoir"}
    ])
    add_exercises(l_fr_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Yes'?", "correct_answer": "Oui", "options": ["Oui", "Non", "Merci", "Pardon"]},
        {"type": "TRANSLATE", "question": "Translate 'Please'", "correct_answer": "S'il vous plaît"},
        {"type": "WORD_BANK", "question": "Assemble 'My name is...'", "correct_answer": "Je m'appelle", "options": ["Je", "m'appelle", "Bonjour", "Merci"]},
        {"type": "MULTIPLE_CHOICE", "question": "Select 'Nice to meet you'", "correct_answer": "Enchanté", "options": ["Enchanté", "Au revoir", "Merci", "Bonjour"]},
        {"type": "TRANSLATE", "question": "Translate 'Excuse me'", "correct_answer": "Excusez-moi"}
    ])
    add_exercises(l_fr_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Bread'?", "correct_answer": "Pain", "options": ["Pain", "Eau", "Fromage", "Vin"]},
        {"type": "TRANSLATE", "question": "Translate 'I eat cheese'", "correct_answer": "Je mange du fromage"},
        {"type": "WORD_BANK", "question": "Assemble 'A glass of water'", "correct_answer": "Un verre d'eau", "options": ["Un", "verre", "d'eau", "Pain", "Vin"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Apple'?", "correct_answer": "Pomme", "options": ["Pomme", "Poire", "Pain", "Lait"]},
        {"type": "TRANSLATE", "question": "Translate 'The coffee is hot'", "correct_answer": "Le café est chaud"}
    ])
    add_exercises(l_fr_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Mother'?", "correct_answer": "Mère", "options": ["Mère", "Père", "Sœur", "Frère"]},
        {"type": "TRANSLATE", "question": "Translate 'My father'", "correct_answer": "Mon père"},
        {"type": "WORD_BANK", "question": "Assemble 'I love my family'", "correct_answer": "J'aime ma famille", "options": ["J'aime", "ma", "famille", "Père", "Mère"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Brother'?", "correct_answer": "Frère", "options": ["Frère", "Sœur", "Fils", "Fille"]},
        {"type": "TRANSLATE", "question": "Translate 'My sister is tall'", "correct_answer": "Ma sœur est grande"}
    ])

    # -------------------------------------------------------------
    # 7. GERMAN COURSE (de)
    # -------------------------------------------------------------
    c_de = Course(title="German", description="Learn German language step by step", language_pair="de")
    db.add(c_de)
    db.commit()

    u_de_1 = Unit(course_id=c_de.id, title="Unit 1: Grundlagen", description="German basics and daily phrases", order=1)
    u_de_2 = Unit(course_id=c_de.id, title="Unit 2: Essen & Reisen", description="Dining and traveling in Germany", order=2)
    db.add_all([u_de_1, u_de_2])
    db.commit()

    s_de_1 = Skill(unit_id=u_de_1.id, title="Begrüßung", icon="🥨", order=1)
    s_de_2 = Skill(unit_id=u_de_1.id, title="Basics", icon="💬", order=2)
    s_de_3 = Skill(unit_id=u_de_2.id, title="Essen", icon="🍺", order=1)
    s_de_4 = Skill(unit_id=u_de_2.id, title="Reisen", icon="🚂", order=2)
    db.add_all([s_de_1, s_de_2, s_de_3, s_de_4])
    db.commit()

    l_de_1 = Lesson(skill_id=s_de_1.id, title="Begrüßung 1", xp_reward=10, order=1)
    l_de_2 = Lesson(skill_id=s_de_2.id, title="Basics 1", xp_reward=10, order=1)
    l_de_3 = Lesson(skill_id=s_de_3.id, title="Essen 1", xp_reward=10, order=1)
    l_de_4 = Lesson(skill_id=s_de_4.id, title="Reisen 1", xp_reward=10, order=1)
    db.add_all([l_de_1, l_de_2, l_de_3, l_de_4])
    db.commit()

    add_exercises(l_de_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Hello'?", "correct_answer": "Hallo", "options": ["Hallo", "Tschüss", "Danke", "Bitte"]},
        {"type": "TRANSLATE", "question": "Translate 'Good morning'", "correct_answer": "Guten Morgen"},
        {"type": "WORD_BANK", "question": "Assemble 'Thank you very much'", "correct_answer": "Vielen Dank", "options": ["Vielen", "Dank", "Hallo", "Bitte"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: ____ (Good day) Herr Smith", "correct_answer": "Guten Tag", "options": ["Guten Tag", "Tschüss", "Nein", "Hallo"]},
        {"type": "TRANSLATE", "question": "Translate 'Goodbye'", "correct_answer": "Auf Wiedersehen"}
    ])
    add_exercises(l_de_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Translate 'My name is...'", "correct_answer": "Ich heiße", "options": ["Ich heiße", "Hallo", "Danke", "Bitte"]},
        {"type": "TRANSLATE", "question": "Translate 'Yes and No'", "correct_answer": "Ja und Nein"},
        {"type": "WORD_BANK", "question": "Assemble 'How are you?'", "correct_answer": "Wie geht es dir", "options": ["Wie", "geht", "es", "dir", "Hallo"]},
        {"type": "MULTIPLE_CHOICE", "question": "Select 'You are welcome'", "correct_answer": "Bitte schön", "options": ["Bitte schön", "Danke", "Hallo", "Tschüss"]},
        {"type": "TRANSLATE", "question": "Translate 'Nice to meet you'", "correct_answer": "Schön dich kennenzulernen"}
    ])
    add_exercises(l_de_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Bread'?", "correct_answer": "Brot", "options": ["Brot", "Wasser", "Milch", "Käse"]},
        {"type": "TRANSLATE", "question": "Translate 'I drink water'", "correct_answer": "Ich trinke Wasser"},
        {"type": "WORD_BANK", "question": "Assemble 'Apple and Cheese'", "correct_answer": "Apfel und Käse", "options": ["Apfel", "und", "Käse", "Brot", "Milch"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Beer'?", "correct_answer": "Bier", "options": ["Bier", "Wein", "Wasser", "Tee"]},
        {"type": "TRANSLATE", "question": "Translate 'The food is good'", "correct_answer": "Das Essen ist gut"}
    ])
    add_exercises(l_de_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Train'?", "correct_answer": "Zug", "options": ["Zug", "Bus", "Auto", "Taxi"]},
        {"type": "TRANSLATE", "question": "Translate 'Where is the station?'", "correct_answer": "Wo ist der Bahnhof?"},
        {"type": "WORD_BANK", "question": "Assemble 'I need a ticket'", "correct_answer": "Ich brauche ein Ticket", "options": ["Ich", "brauche", "ein", "Ticket", "Zug"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Hotel'?", "correct_answer": "Hotel", "options": ["Hotel", "Haus", "Stadt", "Zimmer"]},
        {"type": "TRANSLATE", "question": "Translate 'Have a safe trip'", "correct_answer": "Gute Reise"}
    ])

    # -------------------------------------------------------------
    # 8. JAPANESE COURSE (ja)
    # -------------------------------------------------------------
    c_ja = Course(title="Japanese", description="Learn Japanese (日本語) basics", language_pair="ja")
    db.add(c_ja)
    db.commit()

    u_ja_1 = Unit(course_id=c_ja.id, title="Unit 1: 基礎 (Basics)", description="Greetings and introduction words in Japanese", order=1)
    u_ja_2 = Unit(course_id=c_ja.id, title="Unit 2: 食べ物と旅行 (Food & Travel)", description="Food items and travel in Japan", order=2)
    db.add_all([u_ja_1, u_ja_2])
    db.commit()

    s_ja_1 = Skill(unit_id=u_ja_1.id, title="挨拶 (Greetings)", icon="⛩️", order=1)
    s_ja_2 = Skill(unit_id=u_ja_1.id, title="自己紹介 (Introductions)", icon="🗣️", order=2)
    s_ja_3 = Skill(unit_id=u_ja_2.id, title="食べ物 (Food)", icon="🍣", order=1)
    s_ja_4 = Skill(unit_id=u_ja_2.id, title="旅行 (Travel)", icon="🚄", order=2)
    db.add_all([s_ja_1, s_ja_2, s_ja_3, s_ja_4])
    db.commit()

    l_ja_1 = Lesson(skill_id=s_ja_1.id, title="挨拶 1", xp_reward=10, order=1)
    l_ja_2 = Lesson(skill_id=s_ja_2.id, title="自己紹介 1", xp_reward=10, order=1)
    l_ja_3 = Lesson(skill_id=s_ja_3.id, title="食べ物 1", xp_reward=10, order=1)
    l_ja_4 = Lesson(skill_id=s_ja_4.id, title="旅行 1", xp_reward=10, order=1)
    db.add_all([l_ja_1, l_ja_2, l_ja_3, l_ja_4])
    db.commit()

    add_exercises(l_ja_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Hello' in Japanese?", "correct_answer": "Konnichiwa / こんにちは", "options": ["Konnichiwa / こんにちは", "Arigatou / ありがとう", "Sayounara / さようなら", "Hai / はい"]},
        {"type": "TRANSLATE", "question": "Translate 'Thank you'", "correct_answer": "Arigatou gozaimasu / ありがとう"},
        {"type": "WORD_BANK", "question": "Assemble 'Good morning'", "correct_answer": "おはよう ございます", "options": ["おはよう", "ございます", "こんにちは", "はい"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: ____ (Hello) minna-san", "correct_answer": "Konnichiwa", "options": ["Konnichiwa", "Arigatou", "Hai", "Iie"]},
        {"type": "TRANSLATE", "question": "Translate 'Goodbye'", "correct_answer": "Sayounara / さようなら"}
    ])
    add_exercises(l_ja_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Translate 'Nice to meet you'", "correct_answer": "Hajimemashite / 初めまして", "options": ["Hajimemashite / 初めまして", "Konnichiwa / こんにちは", "Arigatou / ありがとう", "Hai / はい"]},
        {"type": "TRANSLATE", "question": "Translate 'My name is...'", "correct_answer": "Watashi no namae wa / 私の名前は"},
        {"type": "WORD_BANK", "question": "Assemble 'Pleased to meet you'", "correct_answer": "よろしく お願いします", "options": ["よろしく", "お願い", "します", "初めまして"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Yes'?", "correct_answer": "Hai / はい", "options": ["Hai / はい", "Iie / いいえ", "Arigatou / ありがとう", "Sumimasen / すみません"]},
        {"type": "TRANSLATE", "question": "Translate 'Excuse me'", "correct_answer": "Sumimasen / すみません"}
    ])
    add_exercises(l_ja_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Water'?", "correct_answer": "Mizu / 水", "options": ["Mizu / 水", "Gohan / ご飯", "Tea / お茶", "Ramen / ラーメン"]},
        {"type": "TRANSLATE", "question": "Translate 'I eat sushi'", "correct_answer": "Sushi wo tabemasu / すしを食べます"},
        {"type": "WORD_BANK", "question": "Assemble 'Water please'", "correct_answer": "お水 を ください", "options": ["お水", "を", "ください", "ご飯", "お茶"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Rice'?", "correct_answer": "Gohan / ご飯", "options": ["Gohan / ご飯", "Mizu / 水", "Sake / 酒", "Sakana / 魚"]},
        {"type": "TRANSLATE", "question": "Translate 'It is delicious'", "correct_answer": "Oishii desu / 美味しいです"}
    ])
    add_exercises(l_ja_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Train station'?", "correct_answer": "Eki / 駅", "options": ["Eki / 駅", "Hotel / ホテル", "Taxi / タクシー", "Kisa / 汽車"]},
        {"type": "TRANSLATE", "question": "Translate 'Where is the station?'", "correct_answer": "Eki wa doko desu ka / 駅はどこですか"},
        {"type": "WORD_BANK", "question": "Assemble 'Bullet train'", "correct_answer": "新幹線 に 乗ります", "options": ["新幹線", "に", "乗ります", "駅", "タクシー"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Hotel'?", "correct_answer": "Hoteru / ホテル", "options": ["Hoteru / ホテル", "Eki / 駅", "Mise / 店", "Kouen / 公園"]},
        {"type": "TRANSLATE", "question": "Translate 'Bon voyage'", "correct_answer": "Yoi tabi wo / 良い旅を"}
    ])

    # -------------------------------------------------------------
    # 9. KOREAN COURSE (ko)
    # -------------------------------------------------------------
    c_ko = Course(title="Korean", description="Learn Korean (한국어) conversation", language_pair="ko")
    db.add(c_ko)
    db.commit()

    u_ko_1 = Unit(course_id=c_ko.id, title="Unit 1: 기초 (Foundations)", description="Korean greetings and introductions", order=1)
    u_ko_2 = Unit(course_id=c_ko.id, title="Unit 2: 음식과 여행 (Food & Travel)", description="Food items and travel in Korea", order=2)
    db.add_all([u_ko_1, u_ko_2])
    db.commit()

    s_ko_1 = Skill(unit_id=u_ko_1.id, title="인사 (Greetings)", icon="🇰🇷", order=1)
    s_ko_2 = Skill(unit_id=u_ko_1.id, title="소개 (Introductions)", icon="🗣️", order=2)
    s_ko_3 = Skill(unit_id=u_ko_2.id, title="음식 (Food)", icon="🍱", order=1)
    s_ko_4 = Skill(unit_id=u_ko_2.id, title="여행 (Travel)", icon="🏙️", order=2)
    db.add_all([s_ko_1, s_ko_2, s_ko_3, s_ko_4])
    db.commit()

    l_ko_1 = Lesson(skill_id=s_ko_1.id, title="인사 1", xp_reward=10, order=1)
    l_ko_2 = Lesson(skill_id=s_ko_2.id, title="소개 1", xp_reward=10, order=1)
    l_ko_3 = Lesson(skill_id=s_ko_3.id, title="음식 1", xp_reward=10, order=1)
    l_ko_4 = Lesson(skill_id=s_ko_4.id, title="여행 1", xp_reward=10, order=1)
    db.add_all([l_ko_1, l_ko_2, l_ko_3, l_ko_4])
    db.commit()

    add_exercises(l_ko_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Hello' in Korean?", "correct_answer": "Annyeonghaseyo / 안녕하세요", "options": ["Annyeonghaseyo / 안녕하세요", "Kamsahamnida / 감사합니다", "Ne / 네", "Aniyo / 아니요"]},
        {"type": "TRANSLATE", "question": "Translate 'Thank you'", "correct_answer": "Gamsahamnida / 감사합니다"},
        {"type": "WORD_BANK", "question": "Assemble 'Nice to meet you'", "correct_answer": "반갑습니다", "options": ["반갑습니다", "안녕하세요", "네", "감사합니다"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: ____ (Hello) 여러분", "correct_answer": "Annyeonghaseyo", "options": ["Annyeonghaseyo", "Kamsahamnida", "Ne", "Aniyo"]},
        {"type": "TRANSLATE", "question": "Translate 'Goodbye'", "correct_answer": "Annyeonghi gyeseyo / 안녕히 계세요"}
    ])
    add_exercises(l_ko_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Translate 'Yes' in Korean", "correct_answer": "Ne / 네", "options": ["Ne / 네", "Aniyo / 아니요", "Annyeong / 안녕", "Gamsa / 감사"]},
        {"type": "TRANSLATE", "question": "Translate 'My name is...'", "correct_answer": "Je ireumeun / 제 이름은"},
        {"type": "WORD_BANK", "question": "Assemble 'What is your name?'", "correct_answer": "이름이 무엇입니까", "options": ["이름이", "무엇입니까", "안녕하세요", "네"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'No'?", "correct_answer": "Aniyo / 아니요", "options": ["Aniyo / 아니요", "Ne / 네", "Annyeong / 안녕", "Gamsa / 감사"]},
        {"type": "TRANSLATE", "question": "Translate 'I am student'", "correct_answer": "Jeoneun haksang imnida / 저는 학생입니다"}
    ])
    add_exercises(l_ko_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Water'?", "correct_answer": "Mul / 물", "options": ["Mul / 물", "Bap / 밥", "Kimchi / 김치", "Gogi / 고기"]},
        {"type": "TRANSLATE", "question": "Translate 'I eat rice'", "correct_answer": "Babeul meogoyo / 밥을 먹어요"},
        {"type": "WORD_BANK", "question": "Assemble 'Water please'", "correct_answer": "물 주세요", "options": ["물", "주세요", "밥", "김치"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Delicious'?", "correct_answer": "Masisseoyo / 맛있어요", "options": ["Masisseoyo / 맛있어요", "Mul / 물", "Bap / 밥", "Gamsa / 감사"]},
        {"type": "TRANSLATE", "question": "Translate 'Kimchi is good'", "correct_answer": "Kimchiga masisseoyo / 김치가 맛있어요"}
    ])
    add_exercises(l_ko_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Subway station'?", "correct_answer": "Jihacheol yeok / 지하철역", "options": ["Jihacheol yeok / 지하철역", "Hotel / 호텔", "Taxi / 택시", "Jip / 집"]},
        {"type": "TRANSLATE", "question": "Translate 'Where is the station?'", "correct_answer": "Yeogi eodi eyo / 역이 어디예요"},
        {"type": "WORD_BANK", "question": "Assemble 'Let's go home'", "correct_answer": "집에 가자", "options": ["집에", "가자", "역", "호텔"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'House'?", "correct_answer": "Jip / 집", "options": ["Jip / 집", "Yeok / 역", "Taxi / 택시", "Jihacheol / 지하철"]},
        {"type": "TRANSLATE", "question": "Translate 'Have a good trip'", "correct_answer": "Jal gayo / 잘 가요"}
    ])

    # -------------------------------------------------------------
    # 10. ITALIAN COURSE (it)
    # -------------------------------------------------------------
    c_it = Course(title="Italian", description="Learn Italian (Italiano) basics", language_pair="it")
    db.add(c_it)
    db.commit()

    u_it_1 = Unit(course_id=c_it.id, title="Unit 1: Le Basi", description="Basic Italian greetings and phrases", order=1)
    u_it_2 = Unit(course_id=c_it.id, title="Unit 2: Cibo e Viaggi", description="Food items and travel in Italy", order=2)
    db.add_all([u_it_1, u_it_2])
    db.commit()

    s_it_1 = Skill(unit_id=u_it_1.id, title="Saluti", icon="🇮🇹", order=1)
    s_it_2 = Skill(unit_id=u_it_1.id, title="Frasi Base", icon="🗣️", order=2)
    s_it_3 = Skill(unit_id=u_it_2.id, title="Cibo", icon="🍕", order=1)
    s_it_4 = Skill(unit_id=u_it_2.id, title="Viaggi", icon="🛵", order=2)
    db.add_all([s_it_1, s_it_2, s_it_3, s_it_4])
    db.commit()

    l_it_1 = Lesson(skill_id=s_it_1.id, title="Saluti 1", xp_reward=10, order=1)
    l_it_2 = Lesson(skill_id=s_it_2.id, title="Frasi Base 1", xp_reward=10, order=1)
    l_it_3 = Lesson(skill_id=s_it_3.id, title="Cibo 1", xp_reward=10, order=1)
    l_it_4 = Lesson(skill_id=s_it_4.id, title="Viaggi 1", xp_reward=10, order=1)
    db.add_all([l_it_1, l_it_2, l_it_3, l_it_4])
    db.commit()

    add_exercises(l_it_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which of these means 'Hello' in Italian?", "correct_answer": "Ciao", "options": ["Ciao", "Grazie", "Prego", "Sì"]},
        {"type": "TRANSLATE", "question": "Translate 'Good morning'", "correct_answer": "Buongiorno"},
        {"type": "WORD_BANK", "question": "Assemble 'Thank you very much'", "correct_answer": "Grazie mille", "options": ["Grazie", "mille", "Ciao", "Prego"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: ____ (Good day) signora", "correct_answer": "Buongiorno", "options": ["Buongiorno", "Grazie", "No", "Ciao"]},
        {"type": "TRANSLATE", "question": "Translate 'Goodbye'", "correct_answer": "Arrivederci"}
    ])
    add_exercises(l_it_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Yes'?", "correct_answer": "Sì", "options": ["Sì", "No", "Grazie", "Per favore"]},
        {"type": "TRANSLATE", "question": "Translate 'My name is...'", "correct_answer": "Mi chiamo"},
        {"type": "WORD_BANK", "question": "Assemble 'Pleased to meet you'", "correct_answer": "Piacere di conoscerti", "options": ["Piacere", "di", "conoscerti", "Ciao"]},
        {"type": "MULTIPLE_CHOICE", "question": "Select 'You're welcome'", "correct_answer": "Prego", "options": ["Prego", "Grazie", "Ciao", "Sì"]},
        {"type": "TRANSLATE", "question": "Translate 'Excuse me'", "correct_answer": "Scusi"}
    ])
    add_exercises(l_it_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Pizza'?", "correct_answer": "Pizza", "options": ["Pizza", "Pane", "Acqua", "Vino"]},
        {"type": "TRANSLATE", "question": "Translate 'I drink water'", "correct_answer": "Bevo acqua"},
        {"type": "WORD_BANK", "question": "Assemble 'A cup of coffee'", "correct_answer": "Tazza di caffè", "options": ["Tazza", "di", "caffè", "Pane", "Vino"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Bread'?", "correct_answer": "Pane", "options": ["Pane", "Formaggio", "Pasta", "Acqua"]},
        {"type": "TRANSLATE", "question": "Translate 'The food is delicious'", "correct_answer": "Il cibo è delizioso"}
    ])
    add_exercises(l_it_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'Train station'?", "correct_answer": "Stazione", "options": ["Stazione", "Albergo", "Taxi", "Strada"]},
        {"type": "TRANSLATE", "question": "Translate 'Where is the hotel?'", "correct_answer": "Dov'è l'albergo?"},
        {"type": "WORD_BANK", "question": "Assemble 'I want a ticket'", "correct_answer": "Voglio un biglietto", "options": ["Voglio", "un", "biglietto", "Taxi"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which word means 'City'?", "correct_answer": "Città", "options": ["Città", "Casa", "Strada", "Piazza"]},
        {"type": "TRANSLATE", "question": "Translate 'Have a good trip'", "correct_answer": "Buon viaggio"}
    ])

    # -------------------------------------------------------------
    # 11. CHESS COURSE (chess)
    # -------------------------------------------------------------
    c_chess = Course(title="Chess", description="Learn chess openings, tactics, and endgames", language_pair="chess")
    db.add(c_chess)
    db.commit()

    u_chess_1 = Unit(course_id=c_chess.id, title="Unit 1: Board & Piece Tactics", description="Mastering piece movements and tactical pins", order=1)
    u_chess_2 = Unit(course_id=c_chess.id, title="Unit 2: Checkmates & Endgames", description="Checkmating patterns and pawn endgame mastery", order=2)
    db.add_all([u_chess_1, u_chess_2])
    db.commit()

    s_chess_1 = Skill(unit_id=u_chess_1.id, title="Piece Moves", icon="♟️", order=1)
    s_chess_2 = Skill(unit_id=u_chess_1.id, title="Tactical Pins", icon="⚔️", order=2)
    s_chess_3 = Skill(unit_id=u_chess_2.id, title="Checkmates", icon="👑", order=1)
    s_chess_4 = Skill(unit_id=u_chess_2.id, title="Endgame Control", icon="🏰", order=2)
    db.add_all([s_chess_1, s_chess_2, s_chess_3, s_chess_4])
    db.commit()

    l_chess_1 = Lesson(skill_id=s_chess_1.id, title="Piece Moves 1", xp_reward=10, order=1)
    l_chess_2 = Lesson(skill_id=s_chess_2.id, title="Tactical Pins 1", xp_reward=10, order=1)
    l_chess_3 = Lesson(skill_id=s_chess_3.id, title="Checkmates 1", xp_reward=10, order=1)
    l_chess_4 = Lesson(skill_id=s_chess_4.id, title="Endgame Control 1", xp_reward=10, order=1)
    db.add_all([l_chess_1, l_chess_2, l_chess_3, l_chess_4])
    db.commit()

    add_exercises(l_chess_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Which piece moves diagonally in any direction?", "correct_answer": "Bishop", "options": ["Bishop", "Rook", "Knight", "Pawn"]},
        {"type": "TRANSLATE", "question": "Translate the chess move 'e4 e5'", "correct_answer": "King's Pawn Opening"},
        {"type": "WORD_BANK", "question": "Assemble 'Knight jumps over pieces'", "correct_answer": "Knight jumps over pieces", "options": ["Knight", "jumps", "over", "pieces", "Rook"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: The ____ (Castle) moves horizontally and vertically", "correct_answer": "Rook", "options": ["Rook", "Bishop", "Knight", "Pawn"]},
        {"type": "TRANSLATE", "question": "What is the most powerful piece on the board?", "correct_answer": "Queen"}
    ])
    add_exercises(l_chess_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "What tactic immobilizes an opponent's piece?", "correct_answer": "Pin", "options": ["Pin", "Fork", "Skewer", "Check"]},
        {"type": "TRANSLATE", "question": "Translate 'Forking two pieces'", "correct_answer": "Attacking two pieces simultaneously"},
        {"type": "WORD_BANK", "question": "Assemble 'Absolute pin on the king'", "correct_answer": "Absolute pin on the king", "options": ["Absolute", "pin", "on", "the", "king"]},
        {"type": "MULTIPLE_CHOICE", "question": "What piece can jump over other pieces to deliver a fork?", "correct_answer": "Knight", "options": ["Knight", "Bishop", "Rook", "Queen"]},
        {"type": "TRANSLATE", "question": "Translate 'Discovered attack'", "correct_answer": "Attack revealed by moving another piece"}
    ])
    add_exercises(l_chess_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "What is the fastest checkmate in chess called?", "correct_answer": "Fool's Mate", "options": ["Fool's Mate", "Scholar's Mate", "Back Rank Mate", "Smothered Mate"]},
        {"type": "TRANSLATE", "question": "Translate 'Scholar's Mate'", "correct_answer": "Four move checkmate attacking f7"},
        {"type": "WORD_BANK", "question": "Assemble 'Back rank checkmate with rook'", "correct_answer": "Back rank checkmate with rook", "options": ["Back", "rank", "checkmate", "with", "rook"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which term describes a position where a player has no legal moves and is not in check?", "correct_answer": "Stalemate", "options": ["Stalemate", "Checkmate", "Draw", "Resignation"]},
        {"type": "TRANSLATE", "question": "Translate 'Smothered mate'", "correct_answer": "Checkmate delivered by a knight surrounded by pieces"}
    ])
    add_exercises(l_chess_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "What is promoting a pawn called?", "correct_answer": "Pawn Promotion", "options": ["Pawn Promotion", "En Passant", "Castling", "Fork"]},
        {"type": "TRANSLATE", "question": "Translate 'Opposition in king endgames'", "correct_answer": "Placing kings facing each other with one square apart"},
        {"type": "WORD_BANK", "question": "Assemble 'Lucena position rook endgame'", "correct_answer": "Lucena position rook endgame", "options": ["Lucena", "position", "rook", "endgame"]},
        {"type": "MULTIPLE_CHOICE", "question": "Which piece usually protects passed pawns in endgames?", "correct_answer": "King", "options": ["King", "Knight", "Pawn", "Bishop"]},
        {"type": "TRANSLATE", "question": "Translate 'Square rule for passed pawn'", "correct_answer": "Counting squares to see if king catches pawn"}
    ])

    # -------------------------------------------------------------
    # 12. MATH COURSE (math)
    # -------------------------------------------------------------
    c_math = Course(title="Math", description="Learn arithmetic, algebra, and geometry", language_pair="math")
    db.add(c_math)
    db.commit()

    u_math_1 = Unit(course_id=c_math.id, title="Unit 1: Arithmetic & Equations", description="Basic calculations and solving linear equations", order=1)
    u_math_2 = Unit(course_id=c_math.id, title="Unit 2: Geometry & Fractions", description="Shapes, area calculations, and fraction operations", order=2)
    db.add_all([u_math_1, u_math_2])
    db.commit()

    s_math_1 = Skill(unit_id=u_math_1.id, title="Arithmetic", icon="➕", order=1)
    s_math_2 = Skill(unit_id=u_math_1.id, title="Linear Equations", icon="📐", order=2)
    s_math_3 = Skill(unit_id=u_math_2.id, title="Fractions", icon="🍕", order=1)
    s_math_4 = Skill(unit_id=u_math_2.id, title="Geometry", icon="🔷", order=2)
    db.add_all([s_math_1, s_math_2, s_math_3, s_math_4])
    db.commit()

    l_math_1 = Lesson(skill_id=s_math_1.id, title="Arithmetic 1", xp_reward=10, order=1)
    l_math_2 = Lesson(skill_id=s_math_2.id, title="Linear Equations 1", xp_reward=10, order=1)
    l_math_3 = Lesson(skill_id=s_math_3.id, title="Fractions 1", xp_reward=10, order=1)
    l_math_4 = Lesson(skill_id=s_math_4.id, title="Geometry 1", xp_reward=10, order=1)
    db.add_all([l_math_1, l_math_2, l_math_3, l_math_4])
    db.commit()

    add_exercises(l_math_1.id, [
        {"type": "MULTIPLE_CHOICE", "question": "What is 15 + 27?", "correct_answer": "42", "options": ["42", "38", "45", "40"]},
        {"type": "TRANSLATE", "question": "Calculate 8 x 7", "correct_answer": "56"},
        {"type": "WORD_BANK", "question": "Assemble equation 'Twelve minus five equals seven'", "correct_answer": "12 minus 5 equals 7", "options": ["12", "minus", "5", "equals", "7"]},
        {"type": "FILL_IN_BLANK", "question": "Complete: 100 / ____ = 10", "correct_answer": "10", "options": ["10", "5", "20", "50"]},
        {"type": "TRANSLATE", "question": "What is 9 squared (9^2)?", "correct_answer": "81"}
    ])
    add_exercises(l_math_2.id, [
        {"type": "MULTIPLE_CHOICE", "question": "Solve for x: x + 5 = 12", "correct_answer": "7", "options": ["7", "6", "8", "5"]},
        {"type": "TRANSLATE", "question": "Solve 2x = 16", "correct_answer": "8"},
        {"type": "WORD_BANK", "question": "Assemble 'Three x plus four equals ten'", "correct_answer": "3x plus 4 equals 10", "options": ["3x", "plus", "4", "equals", "10"]},
        {"type": "MULTIPLE_CHOICE", "question": "Solve for y: 3y - 9 = 0", "correct_answer": "3", "options": ["3", "9", "1", "0"]},
        {"type": "TRANSLATE", "question": "Solve 5x = 45", "correct_answer": "9"}
    ])
    add_exercises(l_math_3.id, [
        {"type": "MULTIPLE_CHOICE", "question": "What is 1/2 + 1/2?", "correct_answer": "1", "options": ["1", "1/4", "2/4", "3/4"]},
        {"type": "TRANSLATE", "question": "Simplify 4/8", "correct_answer": "1/2"},
        {"type": "WORD_BANK", "question": "Assemble 'One third plus two thirds equals one'", "correct_answer": "1/3 plus 2/3 equals 1", "options": ["1/3", "plus", "2/3", "equals", "1"]},
        {"type": "MULTIPLE_CHOICE", "question": "What is 3/4 converted to percentage?", "correct_answer": "75%", "options": ["75%", "50%", "25%", "80%"]},
        {"type": "TRANSLATE", "question": "Calculate 1/4 of 100", "correct_answer": "25"}
    ])
    add_exercises(l_math_4.id, [
        {"type": "MULTIPLE_CHOICE", "question": "What is the sum of interior angles in a triangle?", "correct_answer": "180 degrees", "options": ["180 degrees", "360 degrees", "90 degrees", "270 degrees"]},
        {"type": "TRANSLATE", "question": "Calculate the area of a rectangle with length 6 and width 4", "correct_answer": "24"},
        {"type": "WORD_BANK", "question": "Assemble 'Perimeter of square with side 5 is 20'", "correct_answer": "Perimeter of square with side 5 is 20", "options": ["Perimeter", "of", "square", "with", "side", "5", "is", "20"]},
        {"type": "MULTIPLE_CHOICE", "question": "What formula calculates the area of a circle?", "correct_answer": "πr²", "options": ["πr²", "2πr", "l x w", "1/2 b x h"]},
        {"type": "TRANSLATE", "question": "What is the Pythagorean theorem formula?", "correct_answer": "a² + b² = c²"}
    ])

    db.commit()
    db.close()
    print("Seeding complete with FILL_IN_BLANK exercises added for all 11 courses!")

if __name__ == "__main__":
    seed_data()

export const families = ['Present Tenses', 'Past Tenses', 'Future Forms', 'Future in the Past'];
export const applications = ['Academic writing', 'Research', 'University communication', 'Presentations', 'IELTS'];

const fill = (prompt, answer, explanation) => ({ prompt, answer, explanation });
const choice = (prompt, answer, distractors, position, explanation) => {
  const options = [...distractors];
  options.splice(position, 0, answer);
  return { prompt, answer, options, explanation };
};

export const lessons = [
  {
    id: 'simple-present', name: 'Simple Present', family: 0, level: 'A2', uses: [0, 2, 4],
    objective: 'Gunakan bentuk present untuk menjelaskan fakta, kebiasaan, dan jadwal tetap dengan kesesuaian subjek dan verba.',
    explanation: 'Gunakan bentuk dasar verba untuk I/you/we/they. Untuk he/she/it, tambahkan -s atau -es sesuai ejaan. Setelah does, gunakan kembali bentuk dasar. Verba be memakai am/is/are serta membentuk pertanyaan tanpa do.',
    patterns: ['S + V1 / V1-s', 'S + do/does not + V1', 'Do/Does + S + V1?'],
    examples: ['The library opens at eight every weekday.', 'Figure 2 shows the distribution of scores.'],
    contrast: 'Simple Present menyatakan rutinitas atau fakta. Present Continuous menyoroti kegiatan yang sedang berjalan atau bersifat sementara.',
    mistake: ['The department offer three courses.', 'The department offers three courses.', 'The department adalah subjek tunggal orang ketiga.'],
    challenge: 'Jelaskan dua layanan kampus dan kapan layanan tersebut tersedia.',
    model: 'The writing centre offers feedback on drafts. It opens at nine on weekdays.',
    questions: [
      fill('Every Monday, the lab ___ (open) at nine.', 'opens', 'The lab adalah subjek tunggal dan every Monday menandai rutinitas.'),
      choice('Pilih kalimat yang menjelaskan isi grafik.', 'The graph shows two trends.', ['The graph show two trends.', 'The graph showing two trends.'], 1, 'Grafik tunggal mengambil shows untuk menyatakan isi grafik.'),
      fill('The tutors do not ___ (review) final exams.', 'review', 'Setelah do not, gunakan bentuk dasar.'),
      choice('Pilih pertanyaan tentang jadwal tetap.', 'Does the seminar start at ten?', ['Does the seminar starts at ten?', 'Do the seminar start at ten?'], 2, 'Does cocok dengan subjek tunggal dan diikuti start.'),
      fill('The university ___ (require) a writing sample for this programme.', 'requires', 'Syarat yang berlaku dinyatakan dengan simple present dan subjek tunggal mengambil -s.')
    ]
  },
  {
    id: 'present-continuous', name: 'Present Continuous', family: 0, level: 'A2', uses: [1, 2, 3],
    objective: 'Laporkan kegiatan yang sedang berlangsung dan bedakan dari kebiasaan reguler.',
    explanation: 'Gunakan am/is/are + verba -ing untuk aksi yang sedang berlangsung sekarang atau selama periode sementara. Verba statif seperti know biasanya memakai simple present.',
    patterns: ['S + am/is/are + V-ing', 'S + am/is/are not + V-ing', 'Am/Is/Are + S + V-ing?'],
    examples: ['We are preparing an application this week.', 'The lecturer is explaining the grading rubric right now.'],
    contrast: 'We meet every week adalah kebiasaan. We are meeting online this week menyoroti pengaturan sementara.',
    mistake: ['I am knowing the deadline.', 'I know the deadline.', 'Know biasanya menyatakan keadaan, sehingga bentuk simple lebih sesuai.'],
    challenge: 'Sampaikan dua hal yang sedang dilakukan kelompok risetmu minggu ini.',
    model: 'We are reviewing the articles this week. I am checking their publication dates.',
    questions: [
      fill('Right now, I ___ (prepare) the application. Tulis frasa lengkap.', 'am preparing', 'I memakai am, diikuti preparing.'),
      choice('Pilih kalimat tentang aksi yang terlihat sekarang.', 'The students are taking notes.', ['The students is taking notes.', 'The students are take notes.'], 0, 'Subjek jamak memakai are dan aksi memakai taking.'),
      fill('This week, the lab is not ___ (accept) visitors.', 'accepting', 'Setelah is not, gunakan verba berakhiran -ing.'),
      choice('Tanyakan apakah proses sedang berlangsung.', 'Are you recording the interview?', ['You are record the interview?', 'Do you recording the interview?'], 2, 'Untuk pertanyaan, letakkan are sebelum you.'),
      fill('At the moment, the tutor ___ (explain) the rubric. Tulis frasa lengkap.', 'is explaining', 'The tutor tunggal mengambil is, diikuti explaining.')
    ]
  },
  {
    id: 'present-perfect', name: 'Present Perfect', family: 0, level: 'B1', uses: [0, 1, 4],
    objective: 'Hubungkan hasil atau pengalaman sebelumnya dengan keadaan saat ini.',
    explanation: 'Gunakan have/has + past participle untuk pengalaman tanpa waktu lampau yang spesifik, hasil yang relevan sekarang, atau keadaan yang berlanjut sampai sekarang. Untuk waktu lampau yang sudah selesai seperti last Friday, gunakan simple past.',
    patterns: ['S + have/has + V3', 'S + have/has not + V3', 'Have/Has + S + V3?'],
    examples: ['Several researchers have questioned this assumption.', 'I have submitted my scholarship application, so it is now under review.'],
    contrast: 'I submitted it yesterday memberi waktu lampau tertentu. I have submitted it menekankan status saat ini.',
    mistake: ['I have submitted it yesterday.', 'I submitted it yesterday.', 'Yesterday adalah periode lampau yang selesai.'],
    challenge: 'Tulis pembaruan tentang dua bagian tugas yang sudah kamu selesaikan.',
    model: 'I have drafted the introduction and checked the references.',
    questions: [
      fill('The report is ready. We ___ (finish) all the revisions. Gunakan present perfect.', 'have finished', 'We memakai have dan finished adalah past participle.'),
      choice('Pilih kalimat present perfect yang sesuai untuk laporan literatur.', 'Several authors have written about this issue.', ['Several authors have wrote about this issue.', 'Several authors has written about this issue.'], 1, 'Authors memakai have, dan bentuk ketiga write adalah written.'),
      fill('She has not ___ (send) the consent forms yet.', 'sent', 'Past participle send adalah sent.'),
      choice('Tanyakan pengalaman tanpa menyebut waktu tertentu.', 'Have you ever presented a poster?', ['Have you ever present a poster?', 'Has you ever presented a poster?'], 0, 'Gunakan Have + you + presented untuk bertanya tentang pengalaman.'),
      fill('So far, the committee ___ (receive) ten applications. Gunakan present perfect.', 'has received', 'So far mencakup waktu hingga sekarang, dan committee diperlakukan sebagai satu unit di sini.')
    ]
  },
  {
    id: 'present-perfect-continuous', name: 'Present Perfect Continuous', family: 0, level: 'B1', uses: [1, 2, 4],
    objective: 'Tekankan durasi proses yang berlanjut sampai sekarang atau baru saja berhenti.',
    explanation: 'Gunakan have/has been + verba -ing. For menunjukkan durasi, seperti for two weeks. Since menunjukkan titik awal, seperti since Monday. Bentuk ini menyoroti proses. Verba statif biasanya memakai present perfect simple.',
    patterns: ['S + have/has been + V-ing', 'S + have/has not been + V-ing', 'Have/Has + S + been + V-ing?'],
    examples: ['We have been collecting data since March.', 'I have been revising my personal statement all morning.'],
    contrast: 'We have analysed 30 responses menekankan jumlah selesai. We have been analysing responses menonjolkan proses.',
    mistake: ['We have been collect data for a week.', 'We have been collecting data for a week.', 'Setelah been, gunakan verba -ing untuk aspek continuous.'],
    challenge: 'Beri pembaruan tentang pekerjaan yang masih berjalan dan sebutkan durasinya.',
    model: 'We have been coding interview transcripts for two weeks, and we are halfway through.',
    questions: [
      fill('We have been ___ (compare) sources since Monday.', 'comparing', 'Been diikuti verba -ing dalam present perfect continuous.'),
      choice('Pilih kalimat yang menekankan proses yang masih berjalan.', 'I have been preparing slides for two hours.', ['I have been prepared slides for two hours.', 'I has been preparing slides for two hours.'], 2, 'I memakai have been dan preparing menyoroti proses.'),
      fill('The researcher ___ (track) changes for six months. Gunakan present perfect continuous.', 'has been tracking', 'Subjek tunggal memakai has been, diikuti tracking.'),
      choice('Tanyakan durasi proses.', 'How long have you been working on the pilot?', ['How long have you been work on the pilot?', 'How long has you been working on the pilot?'], 1, 'Gunakan have sebelum you dan working setelah been.'),
      fill('We have been testing the app ___ (since/for) three days.', 'for', 'Three days adalah durasi, sehingga menggunakan for.')
    ]
  },
  {
    id: 'simple-past', name: 'Simple Past', family: 1, level: 'A2', uses: [0, 1, 4],
    objective: 'Laporkan metode, hasil, atau kejadian yang selesai pada waktu lampau.',
    explanation: 'Gunakan bentuk lampau verba untuk kalimat afirmatif. Verba reguler biasanya memakai -ed. Setelah did, gunakan bentuk dasar. Untuk be, gunakan was/were, termasuk pada negatif dan pertanyaan tanpa did.',
    patterns: ['S + V2', 'S + did not + V1', 'Did + S + V1?'],
    examples: ['We interviewed twelve students in May.', 'The committee sent its decision last Friday.'],
    contrast: 'Simple Past menempatkan peristiwa pada masa lampau yang selesai. Present Perfect menghubungkan peristiwa dengan masa kini tanpa penanda waktu lampau yang selesai.',
    mistake: ['Did you submitted the report?', 'Did you submit the report?', 'Did sudah menandai waktu lampau.'],
    challenge: 'Tulis dua langkah metode yang kamu selesaikan minggu lalu.',
    model: 'Last week, we recruited twelve volunteers and recorded their responses.',
    questions: [
      fill('Last Friday, the lecturer ___ (send) feedback.', 'sent', 'Sent adalah bentuk lampau tidak beraturan dari send.'),
      choice('Pilih pernyataan metode yang telah selesai kemarin.', 'We tested the samples yesterday.', ['We test the samples yesterday.', 'We have tested the samples yesterday.'], 0, 'Yesterday menempatkan kegiatan dalam periode lampau yang selesai.'),
      fill('We did not ___ (include) incomplete forms.', 'include', 'Setelah did not, gunakan bentuk dasar.'),
      choice('Pilih pertanyaan yang tepat.', 'Did the students attend the lecture?', ['Did the students attended the lecture?', 'Do the students attended the lecture?'], 1, 'Did diikuti subjek dan attend.'),
      fill('The two lectures ___ (be) online last semester.', 'were', 'Subjek jamak memakai were dalam bentuk lampau.')
    ]
  },
  {
    id: 'past-continuous', name: 'Past Continuous', family: 1, level: 'B1', uses: [1, 2, 3],
    objective: 'Jelaskan kegiatan yang sedang berlangsung pada titik lampau tertentu.',
    explanation: 'Gunakan was/were + verba -ing sebagai latar kejadian lain atau untuk menggambarkan proses pada waktu lampau. Simple past sering dipakai untuk kejadian yang terjadi di tengah proses tersebut.',
    patterns: ['S + was/were + V-ing', 'S + was/were not + V-ing', 'Was/Were + S + V-ing?'],
    examples: ['We were collecting survey responses when the server went down.', 'At ten, the speaker was answering questions.'],
    contrast: 'The lecturer explained the method merangkum kejadian. The lecturer was explaining the method when I arrived menunjukkan proses yang sedang terjadi saat itu.',
    mistake: ['The students was taking notes.', 'The students were taking notes.', 'Subjek jamak memakai were.'],
    challenge: 'Ceritakan apa yang sedang dilakukan timmu ketika koneksi internet terputus.',
    model: 'We were uploading the poster when the connection dropped.',
    questions: [
      fill('At ten yesterday, I ___ (write) my abstract. Gunakan past continuous.', 'was writing', 'I memakai was, diikuti writing.'),
      choice('Pilih aksi yang menjadi latar saat listrik padam.', 'The team was running the experiment.', ['The team was run the experiment.', 'The team has been running the experiment.'], 2, 'Was running menggambarkan proses pada waktu lampau itu.'),
      fill('The students were not ___ (listen) when the alarm rang.', 'listening', 'Were not diikuti verba -ing.'),
      choice('Tanyakan kegiatan yang sedang berjalan pada pukul sembilan kemarin.', 'Were you recording at nine yesterday?', ['Was you recording at nine yesterday?', 'Were you record at nine yesterday?'], 0, 'You memakai were, dan bentuk utama recording.'),
      fill('We ___ (wait) in the hall when the lecture began. Gunakan past continuous.', 'were waiting', 'We memakai were dan waiting menjadi latar untuk began.')
    ]
  },
  {
    id: 'past-perfect', name: 'Past Perfect', family: 1, level: 'B1', uses: [0, 1, 3],
    objective: 'Jelaskan peristiwa yang selesai sebelum titik atau peristiwa lain di masa lampau.',
    explanation: 'Gunakan had + past participle untuk melihat kembali dari titik lampau. Jika urutan sudah jelas dengan before atau after, simple past juga sering mungkin. Past perfect berguna untuk menegaskan bahwa hasilnya sudah ada pada titik acuan.',
    patterns: ['S + had + V3', 'S + had not + V3', 'Had + S + V3?'],
    examples: ['By the time the seminar began, we had printed the handouts.', 'The panel had read the proposal before the interview.'],
    contrast: 'When I arrived, they started memberi urutan kedatangan lalu mulai. When I arrived, they had started menempatkan awal kegiatan sebelum kedatangan.',
    mistake: ['We had wrote the abstract by Monday.', 'We had written the abstract by Monday.', 'Bentuk ketiga write adalah written.'],
    challenge: 'Jelaskan persiapan yang sudah selesai sebelum presentasimu dimulai.',
    model: 'By the time my presentation began, I had checked the projector and opened my slides.',
    questions: [
      fill('By the time the tutor arrived, we ___ (finish) the draft. Gunakan past perfect.', 'had finished', 'Penyelesaian terjadi sebelum kedatangan, sehingga gunakan had finished.'),
      choice('Kalimat mana menunjukkan bahwa analisis selesai sebelum rapat?', 'We had analysed the data when the meeting began.', ['We began analysing the data when the meeting began.', 'We were still analysing the data when the meeting began.'], 1, 'Had analysed menempatkan analisis sebelum rapat.'),
      fill('She had not ___ (see) the rubric before the workshop.', 'seen', 'Bentuk ketiga see adalah seen.'),
      choice('Pilih bentuk pertanyaan past perfect.', 'Had you checked the figures before submission?', ['Had you check the figures before submission?', 'Did you had checked the figures before submission?'], 2, 'Susun Had + you + checked.'),
      fill('At the time of the interview, he ___ (already / read) the proposal. Gunakan past perfect.', 'had already read', 'Already lazim diletakkan setelah had dan sebelum past participle.')
    ]
  },
  {
    id: 'past-perfect-continuous', name: 'Past Perfect Continuous', family: 1, level: 'B2', uses: [1, 2, 3],
    objective: 'Laporkan durasi proses sebelum kejadian atau titik acuan di masa lampau.',
    explanation: 'Gunakan had been + verba -ing. Bentuk ini memperlihatkan proses yang dimulai lebih awal dan berlanjut hingga atau mendekati titik lampau acuan.',
    patterns: ['S + had been + V-ing', 'S + had not been + V-ing', 'Had + S + been + V-ing?'],
    examples: ['We had been recruiting participants for a month when the study paused.', 'She was tired because she had been preparing slides all night.'],
    contrast: 'Had prepared the slides menekankan hasil. Had been preparing slides menekankan kegiatan atau durasinya.',
    mistake: ['We had been analyse data for weeks.', 'We had been analysing data for weeks.', 'Setelah had been, gunakan verba -ing untuk menyatakan proses.'],
    challenge: 'Jelaskan berapa lama proses penelitian berlangsung ketika tim mengubah rencana.',
    model: 'We had been recording observations for two months when we changed the sampling plan.',
    questions: [
      fill('We had been ___ (collect) responses for a month when the survey closed.', 'collecting', 'Had been diikuti bentuk -ing.'),
      choice('Pilih bentuk yang menekankan durasi hingga rapat kemarin.', 'They had been testing the model for two weeks.', ['They had been test the model for two weeks.', 'They have been testing the model for two weeks.'], 0, 'Had been testing mengacu pada periode sebelum rapat lampau.'),
      fill('Before the update, I ___ (use) the old template for months. Gunakan past perfect continuous.', 'had been using', 'Had been using menyatakan proses hingga titik lampau.'),
      choice('Pilih pertanyaan tentang durasi sebelum penutupan studi.', 'Had the team been recruiting for a month?', ['Have the team been recruiting for a month?', 'Had the team being recruiting for a month?'], 1, 'Pertanyaan past perfect continuous memakai Had + S + been + V-ing.'),
      fill('They had not been ___ (record) sessions before the policy changed.', 'recording', 'Verba utama berbentuk -ing setelah had not been.')
    ]
  },
  {
    id: 'simple-future', name: 'Simple Future', family: 2, level: 'A2', uses: [2, 3, 4],
    objective: 'Gunakan will untuk menyampaikan prediksi, tawaran, atau komitmen akademik.',
    explanation: 'Pola yang dilatih adalah will + bentuk dasar. Bahasa Inggris juga memakai be going to untuk rencana atau prediksi berbasis bukti dan present continuous untuk pengaturan yang sudah dibuat. Pilihan bergantung pada makna.',
    patterns: ['S + will + V1', 'S + will not + V1', 'Will + S + V1?'],
    examples: ['I will send the revised draft this evening.', 'The new policy will probably affect international applicants.'],
    contrast: 'I will send it menyatakan komitmen. I am meeting my tutor at three menunjukkan pengaturan yang sudah dibuat.',
    mistake: ['She will sends the report.', 'She will send the report.', 'Setelah will, selalu gunakan bentuk dasar.'],
    challenge: 'Balas email dosen dengan satu komitmen dan satu pertanyaan tentang langkah berikutnya.',
    model: 'I will send the revised draft on Thursday. Will you review the methods section?',
    questions: [
      fill('I promise I ___ (send) the draft tonight. Gunakan will.', 'will send', 'Will + send dapat menyatakan komitmen.'),
      choice('Pilih bentuk prediksi dengan will.', 'The change will affect enrolment.', ['The change will affects enrolment.', 'The change will affecting enrolment.'], 2, 'Will diikuti bentuk dasar affect.'),
      fill('The department will not ___ (extend) the deadline.', 'extend', 'Will not tetap diikuti bentuk dasar.'),
      choice('Pilih pertanyaan langsung dengan will.', 'Will the office accept a digital copy?', ['Will the office accepts a digital copy?', 'Does the office will accept a digital copy?'], 0, 'Tempatkan will sebelum subjek, lalu gunakan accept.'),
      fill('I ___ (check) the references for you. Gunakan will untuk menawarkan bantuan.', 'will check', 'Will check menyatakan tawaran pada konteks ini.')
    ]
  },
  {
    id: 'future-continuous', name: 'Future Continuous', family: 2, level: 'B1', uses: [1, 2, 3],
    objective: 'Jelaskan kegiatan yang diperkirakan sedang berlangsung pada waktu mendatang.',
    explanation: 'Gunakan will be + verba -ing untuk melihat suatu kegiatan dari titik waktu mendatang. Bentuk tanya juga dapat dipakai untuk menanyakan rencana secara netral.',
    patterns: ['S + will be + V-ing', 'S + will not be + V-ing', 'Will + S + be + V-ing?'],
    examples: ['At this time tomorrow, we will be presenting our findings.', 'Will you be using the seminar room at eleven?'],
    contrast: 'We will present at ten merujuk pada kegiatan atau waktu mulai. At ten, we will be presenting menempatkan kita di tengah kegiatan.',
    mistake: ['We will be present our findings at ten.', 'We will be presenting our findings at ten.', 'Untuk aksi continuous, be diikuti presenting.'],
    challenge: 'Jelaskan kapan kamu tidak bisa menerima panggilan karena kegiatan konferensi.',
    model: 'At ten tomorrow, I will be presenting my poster, so I can take your call after eleven.',
    questions: [
      fill('At noon tomorrow, I ___ (attend) a lecture. Gunakan future continuous.', 'will be attending', 'Will be attending menunjukkan aksi sedang berlangsung pada waktu mendatang.'),
      choice('Pilih kalimat yang menyoroti kegiatan yang tengah berlangsung saat itu.', 'We will be interviewing applicants at eleven tomorrow.', ['We will be interview applicants at eleven tomorrow.', 'We will have interviewed all applicants by eleven tomorrow.'], 1, 'Will be interviewing menyoroti proses pada pukul sebelas.'),
      fill('The lab will not be ___ (run) tests during the inspection.', 'running', 'Run menjadi running setelah will not be.'),
      choice('Pilih pertanyaan future continuous tentang penggunaan ruang.', 'Will you be using the room at two?', ['Will you using the room at two?', 'Will you be use the room at two?'], 2, 'Susun Will + you + be + using.'),
      fill('At this time next week, the panel ___ (review) submissions. Gunakan future continuous.', 'will be reviewing', 'Will be reviewing melihat proses dari titik mendatang.')
    ]
  },
  {
    id: 'future-perfect', name: 'Future Perfect', family: 2, level: 'B2', uses: [0, 1, 3],
    objective: 'Nyatakan target yang diperkirakan selesai paling lambat pada waktu mendatang.',
    explanation: 'Gunakan will have + past participle untuk melihat kembali dari titik masa depan. By Friday berarti paling lambat Jumat. Until Friday biasanya menunjukkan kegiatan atau keadaan yang berlangsung sampai Jumat.',
    patterns: ['S + will have + V3', 'S + will not have + V3', 'Will + S + have + V3?'],
    examples: ['By the end of June, the team will have completed the pilot.', 'We will have sent the invitations by noon.'],
    contrast: 'At noon we will be writing the report berarti masih dalam proses. By noon we will have written it menekankan penyelesaian paling lambat tengah hari.',
    mistake: ['We will have wrote the report by noon.', 'We will have written the report by noon.', 'Setelah will have, gunakan written, bentuk ketiga write.'],
    challenge: 'Sampaikan dua hasil yang ditargetkan selesai sebelum rapat pembimbing.',
    model: 'By our next meeting, I will have cleaned the dataset and drafted two figures.',
    questions: [
      fill('By Friday, we ___ (submit) the application. Gunakan future perfect.', 'will have submitted', 'Will have submitted menyatakan hasil selesai paling lambat Jumat.'),
      choice('Pilih kalimat yang menegaskan survei selesai paling lambat pukul lima.', 'We will have closed the survey by five.', ['We will be closing the survey at five.', 'We will have close the survey by five.'], 0, 'Will have closed menyatakan penyelesaian dan by menandai batas waktu.'),
      fill('She will not have ___ (write) the conclusion by then.', 'written', 'Bentuk ketiga write adalah written.'),
      choice('Pilih pertanyaan future perfect tentang tenggat.', 'Will they have finished by noon?', ['Will they have finish by noon?', 'Will have they finished by noon?'], 1, 'Letakkan subjek setelah will, sebelum have + V3.'),
      fill('We will have filed the ethics paperwork ___ (by/until) Friday.', 'by', 'By cocok dengan penyelesaian paling lambat pada tenggat.')
    ]
  },
  {
    id: 'future-perfect-continuous', name: 'Future Perfect Continuous', family: 2, level: 'B2', uses: [1, 2, 3],
    objective: 'Nyatakan berapa lama suatu proses sudah berlangsung ketika titik masa depan tercapai.',
    explanation: 'Gunakan will have been + verba -ing untuk durasi sampai titik mendatang. Bentuk ini berguna jika lamanya kegiatan penting dan konteks menyediakan titik acuan yang jelas.',
    patterns: ['S + will have been + V-ing', 'S + will not have been + V-ing', 'Will + S + have been + V-ing?'],
    examples: ['By July, we will have been monitoring the site for a year.', 'By the symposium, she will have been working on the project for eighteen months.'],
    contrast: 'Will have published three papers menekankan hasil. Will have been working for three years menekankan lamanya proses.',
    mistake: ['We will have been monitor the site for a year.', 'We will have been monitoring the site for a year.', 'Setelah will have been, gunakan monitoring.'],
    challenge: 'Jelaskan berapa lama kamu akan menjalankan proyek pada saat konferensi.',
    model: 'By the conference in September, I will have been studying this topic for two years.',
    questions: [
      fill('By June, I ___ (study) here for two years. Gunakan future perfect continuous.', 'will have been studying', 'Will have been studying mengukur durasi hingga Juni.'),
      choice('Pilih bentuk yang menekankan durasi proses hingga September.', 'We will have been collecting samples for a year.', ['We will have been collected samples for a year.', 'We will be collect samples for a year.'], 2, 'Collecting adalah bentuk -ing yang diperlukan setelah have been.'),
      fill('By the end of May, she will not have been ___ (teach) here for a full year.', 'teaching', 'Setelah been, gunakan teaching untuk menyoroti durasi.'),
      choice('Pilih pertanyaan future perfect continuous.', 'Will you have been working here for a year by June?', ['Will you have being working here for a year by June?', 'Will you been working here for a year by June?'], 1, 'Gunakan Will + S + have been + V-ing.'),
      fill('By our next meeting, we will have been planning this project ___ (since/for) six months.', 'for', 'Six months adalah durasi, sehingga gunakan for.')
    ]
  },
  {
    id: 'simple-future-in-the-past', name: 'Simple Future in the Past', family: 3, level: 'B1', uses: [0, 2, 3],
    objective: 'Laporkan rencana atau prediksi yang masih berada di masa depan dari sudut pandang lampau.',
    explanation: 'Would + bentuk dasar dapat menjadi bentuk pelaporan untuk will setelah verba lampau seperti said atau expected. Was/were going to juga dapat melaporkan niat. Bentuk ini tidak dengan sendirinya memastikan hasilnya terjadi.',
    patterns: ['S + would + V1', 'S + would not + V1', 'Would + S + V1?'],
    examples: ['The adviser said she would review the draft on Friday.', 'We thought the panel would announce its decision the following week.'],
    contrast: 'She says she will review it berangkat dari sekarang. She said she would review it berangkat dari saat pernyataan lampau.',
    mistake: ['The adviser said she would reviewed it.', 'The adviser said she would review it.', 'Would diikuti bentuk dasar.'],
    challenge: 'Laporkan dua rencana yang dijelaskan oleh pembimbing pada pertemuan kemarin.',
    model: 'The adviser said she would review the methods and email her comments on Friday.',
    questions: [
      fill('Yesterday, the adviser said she ___ (send) the feedback later. Gunakan would.', 'would send', 'Would send melaporkan rencana dari sudut pandang kemarin.'),
      choice('Pilih laporan untuk “I will review it on Friday.”', 'She said she would review it on Friday.', ['She said she would reviewed it on Friday.', 'She said she would reviewing it on Friday.'], 0, 'Gunakan would dengan bentuk dasar review.'),
      fill('The office said it would not ___ (accept) late applications.', 'accept', 'Would not diikuti bentuk dasar.'),
      choice('Pilih bentuk pertanyaan langsung yang sesuai setelah “We wondered.”', 'Would the lecture start on time?', ['Would the lecture starts on time?', 'Did the lecture would start on time?'], 1, 'Pertanyaan langsung memakai Would + S + V1.'),
      fill('We were going to ___ (present) on Friday, but the event was cancelled.', 'present', 'Pola alternatif was/were going to memakai verba dasar.')
    ]
  },
  {
    id: 'future-continuous-in-the-past', name: 'Future Continuous in the Past', family: 3, level: 'B2', uses: [1, 2, 3],
    objective: 'Laporkan kegiatan yang diperkirakan sedang berlangsung pada waktu yang akan datang relatif terhadap titik lampau.',
    explanation: 'Gunakan would be + verba -ing untuk melaporkan perkiraan atau pengaturan dari sudut pandang lampau. Tambahkan titik acuan, misalnya yesterday she said, agar fungsi pelaporannya jelas.',
    patterns: ['S + would be + V-ing', 'S + would not be + V-ing', 'Would + S + be + V-ing?'],
    examples: ['At yesterday’s briefing, they said they would be interviewing students at ten the next day.', 'The lecturer expected to be away and said she would be attending a conference.'],
    contrast: 'She said she would teach melaporkan rencana kegiatan. She said she would be teaching at ten menyoroti kegiatan yang sedang berlangsung pada pukul sepuluh.',
    mistake: ['They said they would be interview students.', 'They said they would be interviewing students.', 'Would be diikuti verba -ing untuk aspek continuous.'],
    challenge: 'Laporkan kegiatan yang menurut tim akan berlangsung pada jam tertentu setelah pengarahan.',
    model: 'At Monday’s briefing, the coordinator said we would be interviewing applicants at nine on Tuesday.',
    questions: [
      fill('Yesterday, she said she ___ (present) at ten the next day. Gunakan would be + V-ing.', 'would be presenting', 'Bentuk ini menyoroti proses yang diperkirakan berlangsung pada pukul sepuluh.'),
      choice('Pilih laporan dari “We will be testing the equipment at noon.”', 'They said they would be testing the equipment at noon.', ['They said they would testing the equipment at noon.', 'They said they would be test the equipment at noon.'], 2, 'Will be testing bergeser menjadi would be testing dalam laporan ini.'),
      fill('He said he would not be ___ (use) the lab that evening.', 'using', 'Pola negatif tetap memakai be + V-ing.'),
      choice('Pilih pertanyaan langsung setelah “I wondered.”', 'Would the team be recording the session?', ['Would the team recording the session?', 'Would the team be record the session?'], 0, 'Susun Would + S + be + V-ing.'),
      fill('We expected the tutors would be ___ (run) workshops on Tuesday morning.', 'running', 'Run menjadi running setelah would be.')
    ]
  },
  {
    id: 'future-perfect-in-the-past', name: 'Future Perfect in the Past', family: 3, level: 'B2', uses: [0, 1, 3],
    objective: 'Laporkan hasil yang semula diperkirakan selesai sebelum tenggat mendatang dari titik lampau.',
    explanation: 'Gunakan would have + past participle setelah penanda sudut pandang lampau, seperti estimated last Monday. Pola yang sama juga muncul dalam pengandaian lampau. Konteks pelaporan menunjukkan suatu ekspektasi dan tidak memastikan hasil aktual.',
    patterns: ['S + would have + V3', 'S + would not have + V3', 'Would + S + have + V3?'],
    examples: ['At Monday’s meeting, the supervisor expected that we would have finished the analysis by Friday.', 'In January, they estimated that the team would have enrolled 50 students by June.'],
    contrast: 'They expected they would have finished by Friday melaporkan ekspektasi. They would have finished if the server had worked menyatakan pengandaian.',
    mistake: ['They expected we would have wrote the report.', 'They expected we would have written the report.', 'Setelah would have, gunakan bentuk ketiga written.'],
    challenge: 'Laporkan target penyelesaian dari rapat minggu lalu dan tambahkan status yang kamu ketahui.',
    model: 'On Monday, we expected that we would have cleaned the data by Friday. The final checks took until Saturday.',
    questions: [
      fill('Last Monday, we estimated we ___ (finish) by Friday. Gunakan would have + V3.', 'would have finished', 'Would have finished memandang target selesai dari titik lampau.'),
      choice('Pilih laporan ekspektasi, dengan tenggat yang masih akan datang pada saat rapat.', 'They expected we would have sent it by noon.', ['They expected we would have send it by noon.', 'They expected we would has sent it by noon.'], 1, 'Gunakan would have + past participle sent.'),
      fill('The panel predicted it would not have ___ (reach) a decision by Thursday.', 'reached', 'Would not have diikuti bentuk ketiga reached.'),
      choice('Pilih pertanyaan langsung tentang target lampau setelah “We wondered.”', 'Would they have completed the pilot by June?', ['Would they have complete the pilot by June?', 'Would have they completed the pilot by June?'], 2, 'Subjek berada antara would dan have.'),
      fill('In March, she expected she would have ___ (write) two chapters by May.', 'written', 'Written adalah bentuk ketiga write.')
    ]
  },
  {
    id: 'future-perfect-continuous-in-the-past', name: 'Future Perfect Continuous in the Past', family: 3, level: 'B2', uses: [1, 2, 3],
    objective: 'Laporkan durasi yang diperkirakan tercapai pada titik yang masih mendatang dari sudut pandang lampau.',
    explanation: 'Gunakan would have been + verba -ing dalam konteks yang menyertakan titik pandang lampau, tenggat relatif terhadapnya, dan durasi. Bentuk ini jarang dipakai. Tanpa konteks pelaporan, pola ini juga dapat dibaca sebagai pengandaian.',
    patterns: ['S + would have been + V-ing', 'S + would not have been + V-ing', 'Would + S + have been + V-ing?'],
    examples: ['In January, they expected that by July they would have been collecting data for one year.', 'At the March meeting, the coordinator calculated that by August the fellows would have been working together for six months.'],
    contrast: 'They expected they would have collected 100 samples menyoroti hasil. They expected they would have been collecting samples for a year menyoroti durasi.',
    mistake: ['We expected we would have been collect data for a year.', 'We expected we would have been collecting data for a year.', 'Aspek continuous memerlukan verba -ing setelah been.'],
    challenge: 'Rangkum perkiraan durasi proyek dari rapat awal tahun hingga tanggal konferensi.',
    model: 'In January, we estimated that by the July conference we would have been monitoring the site for two years.',
    questions: [
      fill('In January, we estimated we ___ (study) the site for a year by July. Gunakan would have been + V-ing.', 'would have been studying', 'Pola ini mengukur lama proses hingga Juli dari sudut pandang Januari.'),
      choice('Pilih bentuk yang melaporkan perkiraan durasi kegiatan.', 'They expected they would have been working for six months by June.', ['They expected they would have been work for six months by June.', 'They expected they would have being working for six months by June.'], 0, 'Gunakan would have been + working.'),
      fill('They expected that by May we would not have been ___ (track) results for a full year.', 'tracking', 'Negasi tidak mengubah bentuk tracking setelah been.'),
      choice('Pilih pertanyaan langsung setelah “At the meeting, we wondered.”', 'Would we have been running trials for a year by June?', ['Would we have been run trials for a year by June?', 'Would have we been running trials for a year by June?'], 2, 'Susun Would + S + have been + V-ing.'),
      fill('She expected to reach a full year in June. She said she would have been teaching ___ (since/for) a year by then.', 'for', 'A year adalah durasi, sehingga gunakan for.')
    ]
  }
];

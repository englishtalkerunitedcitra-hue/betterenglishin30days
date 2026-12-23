export const families = ['Present Tenses', 'Past Tenses', 'Future Forms', 'Future in the Past'];
export const applications = ['Academic writing', 'Research', 'University communication', 'Presentations', 'IELTS'];

export const lessons = [
  {
    id: 'simple-present', name: 'Simple Present', family: 0, level: 'A2', uses: [0, 2, 4],
    objective: 'Gunakan bentuk present untuk menjelaskan fakta, kebiasaan, dan jadwal tetap dengan kesesuaian subjek dan verba.',
    explanation: 'Gunakan bentuk dasar verba untuk I/you/we/they. Untuk he/she/it, tambahkan -s atau -es sesuai ejaan. Setelah does, gunakan kembali bentuk dasar. Verba be memakai am/is/are serta membentuk pertanyaan tanpa do.',
    patterns: ['S + V1 / V1-s', 'S + do/does not + V1', 'Do/Does + S + V1?'],
    examples: ['The library opens at eight every weekday.', 'Figure 2 shows the distribution of scores.'],
    mistake: ['The department offer three courses.', 'The department offers three courses.', 'The department adalah subjek tunggal orang ketiga.'],
    challenge: 'Jelaskan dua layanan kampus dan kapan layanan tersebut tersedia.',
    model: 'The writing centre offers feedback on drafts. It opens at nine on weekdays.'
  },
  {
    id: 'present-continuous', name: 'Present Continuous', family: 0, level: 'A2', uses: [1, 2, 3],
    objective: 'Laporkan kegiatan yang sedang berlangsung dan bedakan dari kebiasaan reguler.',
    explanation: 'Gunakan am/is/are + verba -ing untuk aksi yang sedang berlangsung sekarang atau selama periode sementara. Verba statif seperti know biasanya memakai simple present.',
    patterns: ['S + am/is/are + V-ing', 'S + am/is/are not + V-ing', 'Am/Is/Are + S + V-ing?'],
    examples: ['We are preparing an application this week.', 'The lecturer is explaining the grading rubric right now.'],
    mistake: ['I am knowing the deadline.', 'I know the deadline.', 'Know biasanya menyatakan keadaan, sehingga bentuk simple lebih sesuai.'],
    challenge: 'Sampaikan dua hal yang sedang dilakukan kelompok risetmu minggu ini.',
    model: 'We are reviewing the articles this week. I am checking their publication dates.'
  },
  {
    id: 'present-perfect', name: 'Present Perfect', family: 0, level: 'B1', uses: [0, 1, 4],
    objective: 'Hubungkan hasil atau pengalaman sebelumnya dengan keadaan saat ini.',
    explanation: 'Gunakan have/has + past participle untuk pengalaman tanpa waktu lampau yang spesifik, hasil yang relevan sekarang, atau keadaan yang berlanjut sampai sekarang. Untuk waktu lampau yang sudah selesai seperti last Friday, gunakan simple past.',
    patterns: ['S + have/has + V3', 'S + have/has not + V3', 'Have/Has + S + V3?'],
    examples: ['Several researchers have questioned this assumption.', 'I have submitted my scholarship application, so it is now under review.'],
    mistake: ['I have submitted it yesterday.', 'I submitted it yesterday.', 'Yesterday adalah periode lampau yang selesai.'],
    challenge: 'Tulis pembaruan tentang dua bagian tugas yang sudah kamu selesaikan.',
    model: 'I have drafted the introduction and checked the references.'
  },
  {
    id: 'present-perfect-continuous', name: 'Present Perfect Continuous', family: 0, level: 'B1', uses: [1, 2, 4],
    objective: 'Tekankan durasi proses yang berlanjut sampai sekarang atau baru saja berhenti.',
    explanation: 'Gunakan have/has been + verba -ing. For menunjukkan durasi, seperti for two weeks. Since menunjukkan titik awal, seperti since Monday. Bentuk ini menyoroti proses. Verba statif biasanya memakai present perfect simple.',
    patterns: ['S + have/has been + V-ing', 'S + have/has not been + V-ing', 'Have/Has + S + been + V-ing?'],
    examples: ['We have been collecting data since March.', 'I have been revising my personal statement all morning.'],
    mistake: ['We have been collect data for a week.', 'We have been collecting data for a week.', 'Setelah been, gunakan verba -ing untuk aspek continuous.'],
    challenge: 'Beri pembaruan tentang pekerjaan yang masih berjalan dan sebutkan durasinya.',
    model: 'We have been coding interview transcripts for two weeks, and we are halfway through.'
  },
  {
    id: 'simple-past', name: 'Simple Past', family: 1, level: 'A2', uses: [0, 1, 4],
    objective: 'Laporkan metode, hasil, atau kejadian yang selesai pada waktu lampau.',
    explanation: 'Gunakan bentuk lampau verba untuk kalimat afirmatif. Verba reguler biasanya memakai -ed. Setelah did, gunakan bentuk dasar. Untuk be, gunakan was/were, termasuk pada negatif dan pertanyaan tanpa did.',
    patterns: ['S + V2', 'S + did not + V1', 'Did + S + V1?'],
    examples: ['We interviewed twelve students in May.', 'The committee sent its decision last Friday.'],
    mistake: ['Did you submitted the report?', 'Did you submit the report?', 'Did sudah menandai waktu lampau.'],
    challenge: 'Tulis dua langkah metode yang kamu selesaikan minggu lalu.',
    model: 'Last week, we recruited twelve volunteers and recorded their responses.'
  },
  {
    id: 'past-continuous', name: 'Past Continuous', family: 1, level: 'B1', uses: [1, 2, 3],
    objective: 'Jelaskan kegiatan yang sedang berlangsung pada titik lampau tertentu.',
    explanation: 'Gunakan was/were + verba -ing sebagai latar kejadian lain atau untuk menggambarkan proses pada waktu lampau. Simple past sering dipakai untuk kejadian yang terjadi di tengah proses tersebut.',
    patterns: ['S + was/were + V-ing', 'S + was/were not + V-ing', 'Was/Were + S + V-ing?'],
    examples: ['We were collecting survey responses when the server went down.', 'At ten, the speaker was answering questions.'],
    mistake: ['The students was taking notes.', 'The students were taking notes.', 'Subjek jamak memakai were.'],
    challenge: 'Ceritakan apa yang sedang dilakukan timmu ketika koneksi internet terputus.',
    model: 'We were uploading the poster when the connection dropped.'
  },
  {
    id: 'past-perfect', name: 'Past Perfect', family: 1, level: 'B1', uses: [0, 1, 3],
    objective: 'Jelaskan peristiwa yang selesai sebelum titik atau peristiwa lain di masa lampau.',
    explanation: 'Gunakan had + past participle untuk melihat kembali dari titik lampau. Jika urutan sudah jelas dengan before atau after, simple past juga sering mungkin. Past perfect berguna untuk menegaskan bahwa hasilnya sudah ada pada titik acuan.',
    patterns: ['S + had + V3', 'S + had not + V3', 'Had + S + V3?'],
    examples: ['By the time the seminar began, we had printed the handouts.', 'The panel had read the proposal before the interview.'],
    mistake: ['We had wrote the abstract by Monday.', 'We had written the abstract by Monday.', 'Bentuk ketiga write adalah written.'],
    challenge: 'Jelaskan persiapan yang sudah selesai sebelum presentasimu dimulai.',
    model: 'By the time my presentation began, I had checked the projector and opened my slides.'
  },
  {
    id: 'past-perfect-continuous', name: 'Past Perfect Continuous', family: 1, level: 'B2', uses: [1, 2, 3],
    objective: 'Laporkan durasi proses sebelum kejadian atau titik acuan di masa lampau.',
    explanation: 'Gunakan had been + verba -ing. Bentuk ini memperlihatkan proses yang dimulai lebih awal dan berlanjut hingga atau mendekati titik lampau acuan.',
    patterns: ['S + had been + V-ing', 'S + had not been + V-ing', 'Had + S + been + V-ing?'],
    examples: ['We had been recruiting participants for a month when the study paused.', 'She was tired because she had been preparing slides all night.'],
    mistake: ['We had been analyse data for weeks.', 'We had been analysing data for weeks.', 'Setelah had been, gunakan verba -ing untuk menyatakan proses.'],
    challenge: 'Jelaskan berapa lama proses penelitian berlangsung ketika tim mengubah rencana.',
    model: 'We had been recording observations for two months when we changed the sampling plan.'
  },
  {
    id: 'simple-future', name: 'Simple Future', family: 2, level: 'A2', uses: [2, 3, 4],
    objective: 'Gunakan will untuk menyampaikan prediksi, tawaran, atau komitmen akademik.',
    explanation: 'Pola yang dilatih adalah will + bentuk dasar. Bahasa Inggris juga memakai be going to untuk rencana atau prediksi berbasis bukti dan present continuous untuk pengaturan yang sudah dibuat. Pilihan bergantung pada makna.',
    patterns: ['S + will + V1', 'S + will not + V1', 'Will + S + V1?'],
    examples: ['I will send the revised draft this evening.', 'The new policy will probably affect international applicants.'],
    mistake: ['She will sends the report.', 'She will send the report.', 'Setelah will, selalu gunakan bentuk dasar.'],
    challenge: 'Balas email dosen dengan satu komitmen dan satu pertanyaan tentang langkah berikutnya.',
    model: 'I will send the revised draft on Thursday. Will you review the methods section?'
  },
  {
    id: 'future-continuous', name: 'Future Continuous', family: 2, level: 'B1', uses: [1, 2, 3],
    objective: 'Jelaskan kegiatan yang diperkirakan sedang berlangsung pada waktu mendatang.',
    explanation: 'Gunakan will be + verba -ing untuk melihat suatu kegiatan dari titik waktu mendatang. Bentuk tanya juga dapat dipakai untuk menanyakan rencana secara netral.',
    patterns: ['S + will be + V-ing', 'S + will not be + V-ing', 'Will + S + be + V-ing?'],
    examples: ['At this time tomorrow, we will be presenting our findings.', 'Will you be using the seminar room at eleven?'],
    mistake: ['We will be present our findings at ten.', 'We will be presenting our findings at ten.', 'Untuk aksi continuous, be diikuti presenting.'],
    challenge: 'Jelaskan kapan kamu tidak bisa menerima panggilan karena kegiatan konferensi.',
    model: 'At ten tomorrow, I will be presenting my poster, so I can take your call after eleven.'
  },
  {
    id: 'future-perfect', name: 'Future Perfect', family: 2, level: 'B2', uses: [0, 1, 3],
    objective: 'Nyatakan target yang diperkirakan selesai paling lambat pada waktu mendatang.',
    explanation: 'Gunakan will have + past participle untuk melihat kembali dari titik masa depan. By Friday berarti paling lambat Jumat. Until Friday biasanya menunjukkan kegiatan atau keadaan yang berlangsung sampai Jumat.',
    patterns: ['S + will have + V3', 'S + will not have + V3', 'Will + S + have + V3?'],
    examples: ['By the end of June, the team will have completed the pilot.', 'We will have sent the invitations by noon.'],
    mistake: ['We will have wrote the report by noon.', 'We will have written the report by noon.', 'Setelah will have, gunakan written, bentuk ketiga write.'],
    challenge: 'Sampaikan dua hasil yang ditargetkan selesai sebelum rapat pembimbing.',
    model: 'By our next meeting, I will have cleaned the dataset and drafted two figures.'
  },
  {
    id: 'future-perfect-continuous', name: 'Future Perfect Continuous', family: 2, level: 'B2', uses: [1, 2, 3],
    objective: 'Nyatakan berapa lama suatu proses sudah berlangsung ketika titik masa depan tercapai.',
    explanation: 'Gunakan will have been + verba -ing untuk durasi sampai titik mendatang. Bentuk ini berguna jika lamanya kegiatan penting dan konteks menyediakan titik acuan yang jelas.',
    patterns: ['S + will have been + V-ing', 'S + will not have been + V-ing', 'Will + S + have been + V-ing?'],
    examples: ['By July, we will have been monitoring the site for a year.', 'By the symposium, she will have been working on the project for eighteen months.'],
    mistake: ['We will have been monitor the site for a year.', 'We will have been monitoring the site for a year.', 'Setelah will have been, gunakan monitoring.'],
    challenge: 'Jelaskan berapa lama kamu akan menjalankan proyek pada saat konferensi.',
    model: 'By the conference in September, I will have been studying this topic for two years.'
  },
  {
    id: 'simple-future-in-the-past', name: 'Simple Future in the Past', family: 3, level: 'B1', uses: [0, 2, 3],
    objective: 'Laporkan rencana atau prediksi yang masih berada di masa depan dari sudut pandang lampau.',
    explanation: 'Would + bentuk dasar dapat menjadi bentuk pelaporan untuk will setelah verba lampau seperti said atau expected. Was/were going to juga dapat melaporkan niat. Bentuk ini tidak dengan sendirinya memastikan hasilnya terjadi.',
    patterns: ['S + would + V1', 'S + would not + V1', 'Would + S + V1?'],
    examples: ['The adviser said she would review the draft on Friday.', 'We thought the panel would announce its decision the following week.'],
    mistake: ['The adviser said she would reviewed it.', 'The adviser said she would review it.', 'Would diikuti bentuk dasar.'],
    challenge: 'Laporkan dua rencana yang dijelaskan oleh pembimbing pada pertemuan kemarin.',
    model: 'The adviser said she would review the methods and email her comments on Friday.'
  },
  {
    id: 'future-continuous-in-the-past', name: 'Future Continuous in the Past', family: 3, level: 'B2', uses: [1, 2, 3],
    objective: 'Laporkan kegiatan yang diperkirakan sedang berlangsung pada waktu yang akan datang relatif terhadap titik lampau.',
    explanation: 'Gunakan would be + verba -ing untuk melaporkan perkiraan atau pengaturan dari sudut pandang lampau. Tambahkan titik acuan, misalnya yesterday she said, agar fungsi pelaporannya jelas.',
    patterns: ['S + would be + V-ing', 'S + would not be + V-ing', 'Would + S + be + V-ing?'],
    examples: ['At yesterday’s briefing, they said they would be interviewing students at ten the next day.', 'The lecturer expected to be away and said she would be attending a conference.'],
    mistake: ['They said they would be interview students.', 'They said they would be interviewing students.', 'Would be diikuti verba -ing untuk aspek continuous.'],
    challenge: 'Laporkan kegiatan yang menurut tim akan berlangsung pada jam tertentu setelah pengarahan.',
    model: 'At Monday’s briefing, the coordinator said we would be interviewing applicants at nine on Tuesday.'
  },
  {
    id: 'future-perfect-in-the-past', name: 'Future Perfect in the Past', family: 3, level: 'B2', uses: [0, 1, 3],
    objective: 'Laporkan hasil yang semula diperkirakan selesai sebelum tenggat mendatang dari titik lampau.',
    explanation: 'Gunakan would have + past participle setelah penanda sudut pandang lampau, seperti estimated last Monday. Pola yang sama juga muncul dalam pengandaian lampau. Konteks pelaporan menunjukkan suatu ekspektasi dan tidak memastikan hasil aktual.',
    patterns: ['S + would have + V3', 'S + would not have + V3', 'Would + S + have + V3?'],
    examples: ['At Monday’s meeting, the supervisor expected that we would have finished the analysis by Friday.', 'In January, they estimated that the team would have enrolled 50 students by June.'],
    mistake: ['They expected we would have wrote the report.', 'They expected we would have written the report.', 'Setelah would have, gunakan bentuk ketiga written.'],
    challenge: 'Laporkan target penyelesaian dari rapat minggu lalu dan tambahkan status yang kamu ketahui.',
    model: 'On Monday, we expected that we would have cleaned the data by Friday. The final checks took until Saturday.'
  },
  {
    id: 'future-perfect-continuous-in-the-past', name: 'Future Perfect Continuous in the Past', family: 3, level: 'B2', uses: [1, 2, 3],
    objective: 'Laporkan durasi yang diperkirakan tercapai pada titik yang masih mendatang dari sudut pandang lampau.',
    explanation: 'Gunakan would have been + verba -ing dalam konteks yang menyertakan titik pandang lampau, tenggat relatif terhadapnya, dan durasi. Bentuk ini jarang dipakai. Tanpa konteks pelaporan, pola ini juga dapat dibaca sebagai pengandaian.',
    patterns: ['S + would have been + V-ing', 'S + would not have been + V-ing', 'Would + S + have been + V-ing?'],
    examples: ['In January, they expected that by July they would have been collecting data for one year.', 'At the March meeting, the coordinator calculated that by August the fellows would have been working together for six months.'],
    mistake: ['We expected we would have been collect data for a year.', 'We expected we would have been collecting data for a year.', 'Aspek continuous memerlukan verba -ing setelah been.'],
    challenge: 'Rangkum perkiraan durasi proyek dari rapat awal tahun hingga tanggal konferensi.',
    model: 'In January, we estimated that by the July conference we would have been monitoring the site for two years.'
  }
];

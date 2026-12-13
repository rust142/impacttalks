import { GraduationCap, UserRound, Users } from 'lucide-react';
import impactTalksLogo from '../assets/images/mitra/IMPACTALKS.png';
import supervisorPhoto from '../assets/images/narasumber/Awaludin,S.KM., M.P.H (Supervisor).jpeg';
import { WEBINAR_SERIES } from '../data/pbmuData';

const roles: Record<string, string> = {
    'Edwin Cahyo Putranto': 'Koordinator Program',
    'Anita Rahayu': 'Sekretaris & Administrasi',
    'Hafidz Choiron Ahmad': 'Bendahara & Kebutuhan Anggaran',
    'Andang Kirmawan': 'Koordinator Narasumber Eksternal',
    'Agung Maulana Malik': 'Pengembang Website, Surat-menyurat & Sertifikat',
    'Maman Rosmana': 'Koordinator Teknis Zoom',
    'Leonando Prastiko': 'Dokumentasi & Rekaman',
    'Muhammad Rafli Rivaldi': 'Koordinator Acara & Rundown',
    'Rizal Ode': 'Publikasi & Kemitraan',
    'Febi Rahmat': 'Registrasi & Pengelolaan Data Peserta',
    'Agus Widiyanto': 'Monitoring, Evaluasi & Rekap Hasil',
};

const photos: Record<string, string> = {
    'Agung Maulana Malik': 'IMG_Agung Maulana Malik.png',
    'Agus Widiyanto': 'IMG_Agus Widiyanto.JPG',
    'Andang Kirmawan': 'IMG_Andang Kirawan.JPG',
    'Anita Rahayu': 'IMG_Anita Rahayu.jpg',
    'Edwin Cahyo Putranto': 'IMG_Edwin Cahyo Putranto.JPG',
    'Febi Rahmat': 'IMG_Febi Rahmat.JPG',
    'Hafidz Choiron Ahmad': 'IMG_Hafidz Choiron Ahmad.JPG',
    'Leonando Prastiko': 'IMG_Leonando Prastiko.JPG',
    'Maman Rosmana': 'IMG_Maman Rosmana.JPG',
    'Muhammad Rafli Rivaldi': 'IMG_Muhammad Rafli Rivaldi.JPG',
    'Rizal Ode': 'IMG_Rizal Ode .JPG',
};

export function TeamPage() {
    return (
        <div className="bg-white">
            <section className="bg-[#063B3D] border-b border-[#0B5C54]">
                <div className="max-w-[1280px] mx-auto px-5 sm:px-6 py-10 lg:py-12">
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Tim Project</h1>
                    <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#D7EFE9]">Tim pelaksana IMPACT Talks 2026, Program Pengabdian Berbasis Masyarakat Universitas Siber Muhammadiyah.</p>
                </div>
            </section>
            <section className="max-w-[1280px] mx-auto px-5 sm:px-6 py-10">
                <div className="grid gap-8 md:grid-cols-[1fr_2fr] border-b border-[#DCE3E0] pb-10">
                    <div className="flex items-center gap-4 rounded-lg border border-[#D7E6E2] bg-[#F2F8F6] p-5">
                        <img src={supervisorPhoto} alt="Foto Awaludin, S.KM., M.P.H." className="h-24 w-24 shrink-0 rounded-full border border-[#EBD38F] object-cover object-top" />
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#98700D]">Supervisor</p>
                            <h2 className="mt-2 font-display text-xl font-bold text-[#083D45]">Awaludin, S.KM., M.P.H.</h2>
                            <p className="mt-2 text-sm text-[#3F4742]">Dosen Administrasi Kesehatan, Universitas Siber Muhammadiyah</p>
                            <p className="mt-2 text-sm text-[#09524B]">Supervisor Program IMPACT Talks 2026</p>
                        </div>
                    </div>
                    <div>
                        <img src={impactTalksLogo} alt="IMPACT Talks 2026" className="mb-5 h-auto w-full max-w-64 object-contain" />
                        <h2 className="font-display text-xl font-bold text-[#083D45]">Tentang Tim</h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#3F4742]">Sebelas mahasiswa lintas program studi berkolaborasi merancang dan melaksanakan kegiatan pengabdian kepada masyarakat, didampingi dosen supervisor.</p>
                        <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-[#09524B]"><span className="inline-flex items-center gap-2"><Users className="w-4 h-4" />11 Mahasiswa</span><span className="inline-flex items-center gap-2"><GraduationCap className="w-4 h-4" />6 Program Studi</span></div>
                    </div>
                </div>
                <h2 className="mt-10 font-display text-2xl font-bold text-[#083D45]">Anggota Tim Project</h2>
                {[{ isCore: true, label: 'Tim Inti' }, { isCore: false, label: 'Anggota Tim' }].map(({ isCore, label }) => {
                    const members = WEBINAR_SERIES.flatMap((series) => series.speakers.map((speaker) => ({ series, speaker })))
                        .sort((first, second) => Object.keys(roles).indexOf(first.speaker.name) - Object.keys(roles).indexOf(second.speaker.name))
                        .filter(({ speaker }) => (Object.keys(roles).indexOf(speaker.name) < 3) === isCore);

                    return (
                        <details key={label} open={isCore} className="mt-4 rounded-lg border border-[#D7E6E2] bg-[#F7FAF9]">
                            <summary className="cursor-pointer px-5 py-4 font-display font-bold text-[#083D45] marker:text-[#09524B]">
                                {label} <span className="ml-1 text-sm font-medium text-[#57615B]">({members.length})</span>
                            </summary>
                            <div className={`grid gap-4 px-4 pb-4 sm:grid-cols-2 ${isCore ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
                                {members.map(({ series, speaker }) => (
                                    <article key={speaker.name} className={`flex items-center gap-4 border rounded-lg p-4 ${speaker.name === 'Edwin Cahyo Putranto' ? 'border-[#D99B26] bg-[#FFF9E9]' : isCore ? 'border-[#0B7358] bg-[#F2F8F6]' : 'border-[#CBE3DE]'}`}>
                                        {photos[speaker.name] ? <img src={`/src/assets/images/pembicara/${encodeURIComponent(photos[speaker.name])}`} alt={`Foto ${speaker.name}`} className="w-16 h-16 shrink-0 rounded-full object-cover object-top bg-[#E5F1EE]" /> : <div className="w-16 h-16 shrink-0 rounded-full bg-[#E5F1EE] flex items-center justify-center text-[#5D736E]"><UserRound aria-hidden="true" /></div>}
                                        <div className="min-w-0"><p className={`text-xs font-semibold ${speaker.name === 'Edwin Cahyo Putranto' ? 'text-[#946300]' : 'text-[#0B7358]'}`}>{roles[speaker.name]}</p><h3 className="mt-1 font-display font-bold text-[#083D45]">{speaker.name}</h3><p className="mt-1 text-xs text-[#57615B]">S1 {speaker.programStudi} · {series.code}</p></div>
                                    </article>
                                ))}
                            </div>
                        </details>
                    );
                })}
            </section>
            <section className="bg-[#063B3D] px-5 py-8 text-center">
                <blockquote className="mx-auto flex max-w-[1280px] items-center justify-center gap-4 font-display text-lg font-bold italic text-white sm:gap-6 sm:text-xl">
                    <span className="hidden h-px flex-1 bg-[#EBB33A]/70 sm:block" aria-hidden="true" />
                    <span>
                        <span className="mr-3 text-[#EBB33A]" aria-hidden="true">“</span>
                        Kolaborasi Mahasiswa, Ilmu untuk Masyarakat
                        <span className="ml-3 text-[#EBB33A]" aria-hidden="true">”</span>
                    </span>
                    <span className="hidden h-px flex-1 bg-[#EBB33A]/70 sm:block" aria-hidden="true" />
                </blockquote>
            </section>
        </div>
    );
}

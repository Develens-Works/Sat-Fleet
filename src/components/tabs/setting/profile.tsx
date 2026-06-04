import LabeledInput from '@/components/low-level/labeledInput'
import LabeledselectInput from '@/components/low-level/labeledselectInput';
import { toFaDigits } from '@/utils/format';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiUser } from 'react-icons/fi'
import { RiGlobalLine } from 'react-icons/ri';

const langitems = [
    { id: 0, name: 'english' },
    { id: 1, name: 'فارسی' },
    { id: 2, name: 'العربیه' },
];

const regionitems = [
    { id: 0, name: 'London GMT(+0:00)' },
    { id: 1, name: 'Dubai GMT(+4:30)' },
    { id: 2, name: 'Tehran GMT(+3:30)' },
];

export default function Profile() {
    const { t } = useTranslation();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [post, setPost] = useState('');
    const [number, setNumber] = useState('');
    const [region, setRegion] = useState('');
    const [lang, setLang] = useState('');

    return (
        <div>
            <div className='p-5 border border-gray-200 dark:border-gray-500 rounded-xl'>
                <p className='flex items-center gap-2 text-sm md:text-[1rem] text-black dark:text-fg'><FiUser /> {t("settings.tabs.profile")}</p>

                <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-5 mt-5'>
                    <LabeledInput
                        label={t("settings.profile.full_name")}
                        id="name-input"
                        type="name"
                        placeholder="System Administrator"
                        value={name}
                        onChange={(e) => setName(e.target.value)}

                    />
                    <LabeledInput
                        label={t("settings.profile.email")}
                        id="email-input"
                        type="email"
                        placeholder="admin@farm.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}

                    />
                    <LabeledInput
                        label={t("settings.profile.phone")}
                        id="number-input"
                        type="text"
                        placeholder={toFaDigits("09123456789")}
                        value={toFaDigits(number)}
                        onChange={(e) => setNumber(e.target.value)}

                    />
                    <LabeledInput
                        label={t("settings.profile.role")}
                        id="post-input"
                        type="post"
                        placeholder="General Manager"
                        value={post}
                        onChange={(e) => setPost(e.target.value)}

                    />
                </div>

            </div>
            <div className='p-5 w-full border border-gray-200 dark:border-gray-500 rounded-xl mt-5'>
                <p className='flex w-full items-center gap-2 text-sm md:text-[1rem] text-black dark:text-fg'><RiGlobalLine /> {t("settings.tabs.regional")}</p>

                <div className="flex gap-5 md:flex-row flex-col w-full">
                    <LabeledselectInput
                        label={t("settings.regional.timezone")}
                        id="region-input"
                        value={region}
                        items={regionitems}
                        onChange={(e) => setRegion(e.target.value)}
                    />
                    <div>
                        <LabeledselectInput
                            label={t("settings.regional.language")}
                            id="lang-input"
                            value={lang}
                            items={langitems}
                            onChange={(e) => setLang(e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

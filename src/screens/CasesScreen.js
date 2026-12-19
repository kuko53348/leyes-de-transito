// screens/CasesScreen.js
// The seven stories. Each case is a decision the student will face on the road;
// solving one earns XP the first time, so the shelf shows what is done.
import { Column, Row, Text, Card, Image, Icon, colors, goTo } from 'flet-box';
import { Page, PageTitle, useWide, Pill } from '../components/ui.js';
import { cases } from '../data/index.js';
import { useProgress } from '../services/progress.js';

const CaseCard = ({ caso, solved }) => (
    Card({
        onPress: () => goTo(`/casos/${caso.id}`),
        cursor: 'pointer',
        bgColor: colors.card,
        elevation: 0,
        padding: 16,
        borderRadius: 16,
        children: [
            Row({
                gap: 12,
                alignItems: 'center',
                width: '100%',
                children: [
                    Image({
                        src: caso.image,
                        alt: `Ilustración del caso: ${caso.title}`,
                        width: 96,
                        height: 64,
                        fit: 'cover',
                        borderRadius: 12,
                        flexShrink: 0
                    }),
                    Column({
                        flex: 1,
                        gap: 4,
                        children: [
                            Row({
                                gap: 8,
                                alignItems: 'center',
                                children: [
                                    solved
                                        ? Icon({ name: 'check_circle', size: 16, color: colors.successStrong })
                                        : null,
                                    Text({ text: caso.title, size: 16, weight: 600, color: colors.text, lineHeight: 1.3, flex: 1 })
                                ].filter(Boolean)
                            }),
                            Text({ text: caso.tagline, size: 12, color: colors.textSecondary, lineHeight: 1.4 })
                        ]
                    }),
                    Icon({ name: 'chevron_right', size: 24, color: colors.textSecondary })
                ]
            })
        ]
    })
);

export const CasesScreen = () => {
    const isWide = useWide();
    const progress = useProgress();
    const solvedCount = cases.filter((caso) => progress.cases[caso.id]?.solved).length;

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            PageTitle({
                title: 'Casos reales',
                subtitle:
                    'Situaciones que pasan todos los días en las calles de Chile. Tú decides qué hacer, y la ley te dice si acertaste — con la regla del libro que lo explica.'
            }),
            Row({
                gap: 8,
                wrap: true,
                width: '100%',
                children: [
                    Pill({ icon: 'psychology', label: `${solvedCount} de ${cases.length} resueltos`, iconColor: colors.primary })
                ]
            }),
            Column({
                gap: isWide ? 16 : 12,
                width: '100%',
                children: cases.map((caso) =>
                    CaseCard({ caso, solved: Boolean(progress.cases[caso.id]?.solved) })
                )
            })
        ]
    });
};

export default CasesScreen;

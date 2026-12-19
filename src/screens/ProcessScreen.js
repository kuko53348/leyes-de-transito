// screens/ProcessScreen.js
// How the licence is actually obtained, step by step, straight from the book's
// final pages — so nobody arrives at the municipalidad without the papers.
import { Container, Column, Row, Text, Button, Icon, colors, goTo } from 'flet-box';
import { Page, PageTitle, useWide } from '../components/ui.js';
import { proceso } from '../data/index.js';

export const ProcessScreen = () => {
    const isWide = useWide();

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            PageTitle({
                title: 'Tu licencia, paso a paso',
                subtitle:
                    'El trámite completo de la licencia Clase B: requisitos, municipalidad, exámenes y entrega. Así se hace en Chile.'
            }),
            Column({
                gap: 12,
                width: '100%',
                children: proceso.steps.map((step, index) => (
                    Container({
                        width: '100%',
                        padding: 16,
                        borderRadius: 12,
                        border: '1px solid ' + colors.border,
                        bgColor: colors.card,
                        children: [
                            Row({
                                gap: 12,
                                alignItems: 'flex-start',
                                width: '100%',
                                children: [
                                    Container({
                                        width: 32,
                                        height: 32,
                                        borderRadius: 999,
                                        bgColor: colors.primary,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        flexShrink: 0,
                                        child: Text({ text: String(index + 1), size: 14, weight: 'bold', color: colors.onPrimary })
                                    }),
                                    Column({
                                        flex: 1,
                                        gap: 4,
                                        children: [
                                            Text({ text: step.title, size: 16, weight: 600, color: colors.text }),
                                            Text({ text: step.detail, size: 14, color: colors.textSecondary, lineHeight: 1.5 }),
                                            Text({ text: `Consejo: ${step.tip}`, size: 12, color: colors.textSecondary, lineHeight: 1.4 })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ))
            }),
            Column({
                gap: 8,
                width: '100%',
                children: [
                    Text({ text: 'Reglas que conviene saber antes de ir', size: 18, weight: 600, color: colors.text }),
                    ...proceso.rules.map((rule) =>
                        Row({
                            gap: 12,
                            alignItems: 'flex-start',
                            width: '100%',
                            children: [
                                Icon({ name: 'fact_check', size: 24, color: colors.primary, flexShrink: 0 }),
                                Column({
                                    flex: 1,
                                    gap: 4,
                                    children: [
                                        Text({ text: rule.title, size: 14, weight: 600, color: colors.text }),
                                        Text({ text: rule.detail, size: 14, color: colors.textSecondary, lineHeight: 1.5 })
                                    ]
                                })
                            ]
                        })
                    )
                ]
            }),
            Button({
                text: 'Rendir el simulacro del examen',
                iconRight: 'arrow_forward',
                bgColor: colors.primary,
                color: colors.onPrimary,
                fullWidth: true,
                onPress: () => goTo('/jugar/examen')
            })
        ]
    });
};

export default ProcessScreen;

// screens/GlossaryScreen.js
// The dictionary, searchable. The search box is deliberately uncontrolled: the
// filter rewrites only the list below it, so typing never rebuilds the input
// (a full re-render would steal the focus mid-word).
import { Container, Column, Row, Text, Input, Icon, colors } from 'flet-box';
import { Page, PageTitle, useWide } from '../components/ui.js';
import { glossary } from '../data/index.js';

let needle = '';

const TermCard = (entry) =>
    Container({
        width: '100%',
        padding: 16,
        borderRadius: 12,
        border: '1px solid ' + colors.border,
        bgColor: colors.card,
        children: [
            Column({
                gap: 4,
                width: '100%',
                children: [
                    Text({ text: entry.term, size: 16, weight: 600, color: colors.primary }),
                    Text({ text: entry.def, size: 14, color: colors.text, lineHeight: 1.5 })
                ]
            })
        ]
    });

export const GlossaryScreen = () => {
    const isWide = useWide();

    const results = (list) =>
        list.length === 0
            ? Row({
                  gap: 12,
                  width: '100%',
                  padding: 16,
                  children: [
                      Icon({ name: 'search_off', size: 24, color: colors.textSecondary }),
                      Text({ text: 'Ningún término coincide con esa búsqueda.', size: 14, color: colors.textSecondary })
                  ]
              })
            : Column({
                  gap: 12,
                  width: '100%',
                  children: list.map(TermCard)
              });

    let host = null;

    const renderList = () => {
        if (!host) return;
        const filtered = needle
            ? glossary.filter((entry) => entry.term.toLowerCase().includes(needle) || entry.def.toLowerCase().includes(needle))
            : glossary;
        const next = results(filtered);
        host.replaceChildren(next);
    };

    const onQuery = (value) => {
        needle = (value || '').toLowerCase();
        renderList();
    };

    const input = Input({
        value: needle,
        placeholder: 'Buscar un término…',
        iconLeft: 'search',
        fullWidth: true,
        size: 'medium',
        onChange: onQuery
    });

    const listHost = () => {
        const filtered = needle
            ? glossary.filter((entry) => entry.term.toLowerCase().includes(needle) || entry.def.toLowerCase().includes(needle))
            : glossary;
        const node = results(filtered);
        host = node;
        return node;
    };

    return Page({
        gap: isWide ? 24 : 16,
        children: [
            PageTitle({
                title: 'Glosario',
                subtitle:
                    'Las palabras que la ley usa y la calle entiende distinto. Búscalas aquí y vuelve a leerlas cuando un capítulo las mencione.'
            }),
            input,
            listHost()
        ]
    });
};

export default GlossaryScreen;

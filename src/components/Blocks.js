// components/Blocks.js
// Renders one `block` of a chapter into a widget. The chapter data uses five
// block kinds — paragraph, lead, fact, list and tip — and this is the single
// place that decides how each looks, so the nine chapters read as one book.
import { Container, Column, Row, Text, Icon, colors } from 'flet-box';

const Dot = () =>
    Container({
        width: 8,
        height: 8,
        borderRadius: 999,
        bgColor: colors.primary,
        marginTop: 8,
        flexShrink: 0
    });

const BlockP = ({ text }) => Text({ text, size: 16, color: colors.text, lineHeight: 1.6 });

const BlockLead = ({ text }) =>
    Container({
        width: '100%',
        padding: 16,
        borderRadius: 8,
        borderLeft: '4px solid ' + colors.primary,
        bgColor: colors.primaryBg,
        children: [
            Text({ text, size: 18, weight: 600, color: colors.text, lineHeight: 1.4 })
        ]
    });

const BlockFact = ({ block }) =>
    Container({
        width: '100%',
        padding: 16,
        borderRadius: 12,
        border: '1px solid ' + colors.border,
        bgColor: colors.card,
        children: [
            Column({
                gap: 8,
                width: '100%',
                children: [
                    Text({ text: block.stat, size: 32, weight: 'bold', color: colors.primary, lineHeight: 1.2 }),
                    Text({ text: block.x, size: 16, color: colors.text, lineHeight: 1.5 }),
                    Text({ text: block.note, size: 12, color: colors.textSecondary, lineHeight: 1.4 })
                ]
            })
        ]
    });

const BlockList = ({ items }) =>
    Column({
        gap: 8,
        width: '100%',
        children: items.map((item) =>
            Row({
                gap: 12,
                alignItems: 'flex-start',
                width: '100%',
                children: [Dot(), Text({ text: item, size: 16, color: colors.text, lineHeight: 1.5, flex: 1 })]
            })
        )
    });

const BlockTip = ({ text }) =>
    Container({
        width: '100%',
        padding: 16,
        borderRadius: 12,
        bgColor: colors.primaryBg,
        children: [
            Row({
                gap: 12,
                alignItems: 'flex-start',
                width: '100%',
                children: [
                    Icon({ name: 'lightbulb', size: 24, color: colors.primary }),
                    Text({ text, size: 14, color: colors.text, lineHeight: 1.5, flex: 1 })
                ]
            })
        ]
    });

export const Block = ({ block }) => {
    if (block.t === 'p') return BlockP({ text: block.x });
    if (block.t === 'lead') return BlockLead({ text: block.x });
    if (block.t === 'fact') return BlockFact({ block });
    if (block.t === 'list') return BlockList({ items: block.x });
    if (block.t === 'tip') return BlockTip({ text: block.x });
    return BlockP({ text: String(block.x || '') });
};

export const Blocks = ({ blocks }) =>
    Column({
        gap: 16,
        width: '100%',
        children: blocks.map((block) => Block({ block }))
    });

export default Blocks;

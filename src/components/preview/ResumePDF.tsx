import React from 'react';
import { Page, Text, View, Document, StyleSheet, Link, Font, Image } from '@react-pdf/renderer';
import { type ResumeState } from '../../types';

// Register fonts
// Import fonts directly to ensure they are bundled
// Import fonts directly to ensure they are bundled
import openSansRegular from '@fontsource/open-sans/files/open-sans-latin-400-normal.woff';
import openSansSemiBold from '@fontsource/open-sans/files/open-sans-latin-600-normal.woff';
import openSansBold from '@fontsource/open-sans/files/open-sans-latin-700-normal.woff';
import openSansItalic from '@fontsource/open-sans/files/open-sans-latin-400-italic.woff';
import openSansSemiBoldItalic from '@fontsource/open-sans/files/open-sans-latin-600-italic.woff';
import openSansBoldItalic from '@fontsource/open-sans/files/open-sans-latin-700-italic.woff';

import robotoRegular from '@fontsource/roboto/files/roboto-latin-400-normal.woff';
import robotoBold from '@fontsource/roboto/files/roboto-latin-700-normal.woff';
import robotoItalic from '@fontsource/roboto/files/roboto-latin-400-italic.woff';

import latoRegular from '@fontsource/lato/files/lato-latin-400-normal.woff';
import latoBold from '@fontsource/lato/files/lato-latin-700-normal.woff';
import latoItalic from '@fontsource/lato/files/lato-latin-400-italic.woff';

import montserratRegular from '@fontsource/montserrat/files/montserrat-latin-400-normal.woff';
import montserratBold from '@fontsource/montserrat/files/montserrat-latin-700-normal.woff';
import montserratItalic from '@fontsource/montserrat/files/montserrat-latin-400-italic.woff';

import merriweatherRegular from '@fontsource/merriweather/files/merriweather-latin-400-normal.woff';
import merriweatherBold from '@fontsource/merriweather/files/merriweather-latin-700-normal.woff';
import merriweatherItalic from '@fontsource/merriweather/files/merriweather-latin-400-italic.woff';

// Register fonts
Font.register({
    family: 'Open Sans',
    fonts: [
        { src: openSansRegular },
        { src: openSansSemiBold, fontWeight: 600 },
        { src: openSansBold, fontWeight: 700 },
        { src: openSansItalic, fontStyle: 'italic' },
        { src: openSansSemiBoldItalic, fontWeight: 600, fontStyle: 'italic' },
        { src: openSansBoldItalic, fontWeight: 700, fontStyle: 'italic' },
    ],
});

Font.register({
    family: 'Roboto',
    fonts: [
        { src: robotoRegular },
        { src: robotoBold, fontWeight: 700 },
        { src: robotoItalic, fontStyle: 'italic' },
    ],
});

Font.register({
    family: 'Lato',
    fonts: [
        { src: latoRegular },
        { src: latoBold, fontWeight: 700 },
        { src: latoItalic, fontStyle: 'italic' },
    ],
});

Font.register({
    family: 'Montserrat',
    fonts: [
        { src: montserratRegular },
        { src: montserratBold, fontWeight: 700 },
        { src: montserratItalic, fontStyle: 'italic' },
    ],
});

Font.register({
    family: 'Merriweather',
    fonts: [
        { src: merriweatherRegular },
        { src: merriweatherBold, fontWeight: 700 },
        { src: merriweatherItalic, fontStyle: 'italic' },
    ],
});

const createStyles = (theme: ResumeState['theme']) => StyleSheet.create({
    page: {
        fontFamily: theme?.font || 'Open Sans',
        fontSize: 10,
        lineHeight: 1.5,
        backgroundColor: '#ffffff',
        color: '#333333',
        flexDirection: 'column',
    },
    header: {
        padding: 30,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    photo: {
        width: 80,
        height: 80,
        borderRadius: 40,
        objectFit: 'cover',
    },
    headerContent: {
        flex: 1,
    },
    name: {
        fontSize: 24,
        fontWeight: 700,
        marginBottom: 16,
        color: theme?.color || '#1e293b',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    title: {
        fontSize: 14,
        color: theme?.color || '#475569',
        marginBottom: 8,
        fontWeight: 600,
    },
    summary: {
        fontSize: 10,
        color: '#64748b',
        lineHeight: 1.4,
    },
    contactBar: {
        backgroundColor: theme?.color || '#1e293b',
        color: '#ffffff',
        padding: 10,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 15,
        fontSize: 9,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    mainContent: {
        flexDirection: 'row',
        flex: 1,
        padding: 30,
        gap: 20,
    },
    leftColumn: {
        width: '60%',
        flexDirection: 'column',
        gap: 20,
    },
    rightColumn: {
        width: '40%',
        flexDirection: 'column',
        gap: 20,
    },
    section: {
        marginBottom: 0,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: 700,
        color: '#1e293b',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#cbd5e1',
        paddingBottom: 2,
    },
    item: {
        marginBottom: 12,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 2,
    },
    itemTitle: {
        fontWeight: 700,
        fontSize: 11,
        color: '#1e293b',
    },
    itemSubtitle: {
        fontSize: 10,
        fontWeight: 600,
        color: '#475569',
        fontStyle: 'italic',
    },
    itemDate: {
        fontSize: 9,
        color: theme?.color || '#64748b',
        fontWeight: 600,
    },
    description: {
        fontSize: 10,
        color: '#334155',
        marginTop: 2,
        textAlign: 'justify',
    },
    skillGroup: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 6,
    },
    skillName: {
        width: 80,
        fontWeight: 700,
        fontSize: 9,
        color: '#1e293b',
        backgroundColor: '#e2e8f0',
        padding: '2 4',
        textAlign: 'center',
        borderRadius: 2,
    },
    skillLevel: {
        flex: 1,
        fontSize: 9,
        color: '#334155',
    },
    languageRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
});

interface ResumePDFProps {
    data: ResumeState;
}

export const ResumePDF: React.FC<ResumePDFProps> = ({ data }) => {
    const { personalInfo, sections, theme } = data;
    const styles = createStyles(theme);

    const renderSectionContent = (sectionId: string, type: string) => {
        const section = sections.find(s => s.id === sectionId);
        if (!section || !section.isVisible) return null;

        return (
            <View key={sectionId} style={styles.section}>
                <Text style={{ ...styles.sectionTitle, color: theme?.color, borderBottomColor: theme?.color + '40' }}>{section.title}</Text>

                <View style={type === 'skills' ? { flexDirection: 'row', flexWrap: 'wrap', gap: 5 } : {}}>
                    {section.items.map((item) => {
                        if (type === 'experience' || type === 'education') {
                            return (
                                <View key={item.id} style={styles.item}>
                                    <View style={styles.itemHeader}>
                                        <Text style={styles.itemTitle}>{item.company || item.school}</Text>
                                        <Text style={styles.itemDate}>
                                            {item.startDate} {item.startDate && item.endDate ? '-' : ''} {item.endDate}
                                        </Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
                                        <Text style={styles.itemSubtitle}>{item.position || item.degree}</Text>
                                        {item.location && <Text style={{ fontSize: 9, color: '#94a3b8' }}>{item.location}</Text>}
                                    </View>
                                    {item.description && <Text style={styles.description}>{item.description}</Text>}
                                </View>
                            );
                        }
                        if (type === 'skills') {
                            const skillsTokens = (item.level || '').split(',').map((s: string) => s.trim()).filter(Boolean);
                            return (
                                <React.Fragment key={item.id}>
                                    {skillsTokens.map((skill: string, i: number) => (
                                        <Text key={i} style={{
                                            fontSize: 9,
                                            backgroundColor: theme?.color || '#334155',
                                            color: '#ffffff',
                                            padding: '3 8',
                                            borderRadius: 4,
                                            marginBottom: 5,
                                        }}>{skill}</Text>
                                    ))}
                                </React.Fragment>
                            );
                        }
                        if (type === 'languages') {
                            return (
                                <View key={item.id} style={styles.languageRow}>
                                    <Text style={{ fontWeight: 700, fontSize: 10 }}>{item.name}</Text>
                                    <Text style={{ fontSize: 10, fontStyle: 'italic', color: theme?.color }}>{item.level}</Text>
                                </View>
                            );
                        }
                        // Projects, Certificates, Custom
                        return (
                            <View key={item.id} style={styles.item}>
                                <Text style={styles.itemTitle}>{item.name}</Text>
                                {item.description && <Text style={styles.description}>{item.description}</Text>}
                            </View>
                        );
                    })}
                </View>
            </View>
        );
    };

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    {personalInfo.photoUrl && (
                        <Image src={personalInfo.photoUrl} style={styles.photo} />
                    )}
                    <View style={styles.headerContent}>
                        <Text style={styles.name}>{personalInfo.fullName}</Text>
                        <Text style={styles.title}>{personalInfo.title}</Text>
                        <Text style={styles.summary}>{personalInfo.summary}</Text>
                    </View>
                </View>

                {/* Contact Bar */}
                <View style={styles.contactBar}>
                    {personalInfo.email && <Text>{personalInfo.email}</Text>}
                    {personalInfo.phone && <Text>• {personalInfo.phone}</Text>}
                    {personalInfo.location && <Text>• {personalInfo.location}</Text>}
                    {personalInfo.website && <Link src={personalInfo.website} style={{ color: '#fff', textDecoration: 'none' }}>• {personalInfo.website.replace(/^https?:\/\//, '')}</Link>}
                    {personalInfo.socials?.linkedin && <Link src={personalInfo.socials.linkedin} style={{ color: '#fff', textDecoration: 'none' }}>• LinkedIn</Link>}
                    {personalInfo.socials?.github && <Link src={personalInfo.socials.github} style={{ color: '#fff', textDecoration: 'none' }}>• GitHub</Link>}
                </View>

                {/* Main Content */}
                <View style={styles.mainContent}>
                    {/* Left Column */}
                    <View style={styles.leftColumn}>
                        {renderSectionContent('experience', 'experience')}
                        {renderSectionContent('projects', 'projects')}
                    </View>

                    {/* Right Column */}
                    <View style={styles.rightColumn}>
                        {renderSectionContent('skills', 'skills')}
                        {renderSectionContent('education', 'education')}
                        {renderSectionContent('certificates', 'certificates')}
                        {renderSectionContent('languages', 'languages')}
                    </View>
                </View>
            </Page>
        </Document>
    );
};

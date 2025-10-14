import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ExternalLink } from 'lucide-react-native';
import { router } from 'expo-router';
import { useLocalization } from '@/hooks/useLocalization';
import Colors from '@/constants/colors';

export default function SourcesReferencesScreen() {
  const insets = useSafeAreaInsets();
  const { language } = useLocalization();

  const handleLinkPress = (url: string) => {
    if (!url.trim() || url.length > 200) return;
    const sanitizedUrl = url.trim();
    Linking.openURL(sanitizedUrl);
  };

  const content = language === 'hr' ? {
    title: "📚 Izvori i Reference",
    description: "Sav edukacijski sadržaj u ovoj aplikaciji temelji se na preporukama i smjernicama uglednih veterinarskih organizacija i stručnih publikacija vezanih uz zdravlje i dobrobit pasa.",
    listTitle: "Ispod je popis izvora koji su korišteni tijekom stvaranja ovog sadržaja:",
    sources: [
      { name: "American Kennel Club (AKC)", url: "https://www.akc.org/expert-advice/health/" },
      { name: "VCA Animal Hospitals", url: "https://vcahospitals.com/know-your-pet" },
      { name: "Merck Veterinary Manual", url: "https://www.merckvetmanual.com/" },
      { name: "ASPCA – Dog Care Library", url: "https://www.aspca.org/pet-care/dog-care" },
      { name: "Cornell University – College of Veterinary Medicine", url: "https://www.vet.cornell.edu" },
      { name: "AVSAB – American Veterinary Society of Animal Behavior", url: "https://avsab.org/resources/" },
      { name: "Humane Society of the United States", url: "https://www.humanesociety.org/resources/dog-care" }
    ],
    disclaimer: "ℹ️ *Ova aplikacija ne zamjenjuje veterinarsku skrb, dijagnozu ili profesionalni savjet. Uvijek se obratite licenciranom veterinaru ako vaš pas ima zdravstvene ili bihevioralne probleme.*"
  } : {
    title: "📚 Sources & References",
    description: "All educational content in this app is based on recommendations and guidelines from reputable veterinary organizations and expert publications related to dog health and wellbeing.",
    listTitle: "Below is a list of sources referenced during the creation of this content:",
    sources: [
      { name: "American Kennel Club (AKC)", url: "https://www.akc.org/expert-advice/health/" },
      { name: "VCA Animal Hospitals", url: "https://vcahospitals.com/know-your-pet" },
      { name: "Merck Veterinary Manual", url: "https://www.merckvetmanual.com/" },
      { name: "ASPCA – Dog Care Library", url: "https://www.aspca.org/pet-care/dog-care" },
      { name: "Cornell University – College of Veterinary Medicine", url: "https://www.vet.cornell.edu" },
      { name: "AVSAB – American Veterinary Society of Animal Behavior", url: "https://avsab.org/resources/" },
      { name: "Humane Society of the United States", url: "https://www.humanesociety.org/resources/dog-care" }
    ],
    disclaimer: "ℹ️ *This app does not replace veterinary care, diagnosis, or professional advice. Always consult a licensed veterinarian if your dog is experiencing health or behavioral issues.*"
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
          <ArrowLeft color={Colors.light.dark} size={22} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{content.title}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.description}>{content.description}</Text>
          
          <Text style={styles.listTitle}>{content.listTitle}</Text>
          
          <View style={styles.sourcesList}>
            {content.sources.map((source) => (
              <TouchableOpacity 
                key={source.name}
                style={styles.sourceItem}
                onPress={() => handleLinkPress(source.url)}
              >
                <View style={styles.sourceContent}>
                  <Text style={styles.bullet}>🔹</Text>
                  <View style={styles.sourceTextContainer}>
                    <Text style={styles.sourceName}>{source.name}</Text>
                    <Text style={styles.sourceUrl}>{source.url}</Text>
                  </View>
                  <ExternalLink color={Colors.light.tint} size={16} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.disclaimerContainer}>
            <Text style={styles.disclaimer}>{content.disclaimer}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00000010',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.light.dark,
    textAlign: 'center',
    flex: 1,
  },
  headerSpacer: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  content: {
    padding: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.light.dark,
    marginBottom: 24,
    textAlign: 'left',
  },
  listTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.light.dark,
    marginBottom: 16,
    textAlign: 'left',
  },
  sourcesList: {
    marginBottom: 32,
  },
  sourceItem: {
    marginBottom: 16,
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.light.border,
    overflow: 'hidden',
  },
  sourceContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  bullet: {
    fontSize: 16,
  },
  sourceTextContainer: {
    flex: 1,
  },
  sourceName: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.light.dark,
    marginBottom: 4,
  },
  sourceUrl: {
    fontSize: 14,
    color: Colors.light.tint,
    textDecorationLine: 'underline',
  },
  disclaimerContainer: {
    backgroundColor: '#FFF3CD',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#FFE69C',
  },
  disclaimer: {
    fontSize: 14,
    lineHeight: 20,
    color: '#856404',
    fontStyle: 'italic',
    textAlign: 'left',
  },
});
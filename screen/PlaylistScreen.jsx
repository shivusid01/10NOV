import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const PlaylistScreen = () => {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            <View style={[styles.logoBar, { height: 12 }]} />
            <View style={[styles.logoBar, { height: 18 }]} />
            <View style={[styles.logoBar, { height: 24 }]} />
          </View>
          <Text style={styles.logo}>HealthCast</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
            }}
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.header}>Playlists</Text>
      <Text style={styles.subHeader}>
        Personalized audio-care plans, curated by you
      </Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#6C757D" />
        <TextInput
          placeholder="Search for name, symptom or condition..."
          placeholderTextColor="#6C757D"
          style={styles.searchInput}
        />
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionHeader}>My Playlists (10)</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <View style={styles.myPlaylistsRow}>
        <PlaylistCard
          icon="heart"
          color="#FFE8D6"
          iconColor="#FF8C42"
          title="My Hypertension Daily Plan"
          episodes="6 Episodes"
          date="Updated: 03.06.2025"
        />
        <PlaylistCard
          icon="checkmark-done-circle"
          color="#E3F2FD"
          iconColor="#1E88E5"
          title="My Post-Surgery Recovery"
          episodes="3 Episodes"
          date="Updated: 03.06.2025"
        />
      </View>

      <TouchableOpacity style={styles.createButton}>
        <Ionicons name="add-circle-outline" size={22} color="#1E88E5" />
        <Text style={styles.createText}>Create new custom playlist</Text>
      </TouchableOpacity>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionHeader}>Doctor-Curated Playlists (12)</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <DoctorPlaylistCard
        color="#E8F5E9"
        icon="pulse-outline"
        title="Chronic Pain"
        episodes="8 episodes"
      />
      <DoctorPlaylistCard
        color="#EDE7F6"
        icon="moon-outline"
        title="Mindfulness for Sleep"
        episodes="8 episodes"
      />
      <DoctorPlaylistCard
        color="#FFF3E0"
        icon="heart-circle-outline"
        title="Healthy Heart Basics"
        episodes="12 episodes"
      />
    </ScrollView>
  );
};

const PlaylistCard = ({ icon, title, episodes, date, color, iconColor }) => (
  <View style={[styles.playlistCard, { backgroundColor: color }]}>
    <View
      style={[styles.iconContainer, { backgroundColor: "rgba(255,255,255,0.7)" }]}
    >
      <Ionicons name={icon} size={32} color={iconColor} />
    </View>
    <Text style={styles.playlistTitle}>{title}</Text>
    <View style={styles.episodeRow}>
      <Ionicons name="musical-notes-outline" size={14} color="#6C757D" style={{ marginRight: 6 }} />
      <Text style={styles.playlistInfo}>{episodes}</Text>
    </View>
    <Text style={styles.playlistDate}>{date}</Text>
  </View>
);

const DoctorPlaylistCard = ({ color, icon, title, episodes }) => (
  <TouchableOpacity style={[styles.docCard, { backgroundColor: "#fff" }]}>
    <View style={styles.docLeft}>
      <View style={[styles.squareIconBox, { backgroundColor: color }]}>
        <Ionicons name={icon} size={22} color="#1E88E5" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.docTitle}>{title}</Text>
        <View style={styles.episodeRow}>
          <Ionicons
            name="musical-notes-outline"
            size={14}
            color="#6C757D"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.docEpisodes}>{episodes}</Text>
        </View>
      </View>
    </View>
    <Ionicons name="chevron-forward-outline" size={20} color="#A0A0A0" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F9FF",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoIcon: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginRight: 8,
    height: 24,
  },
  logoBar: {
    width: 3,
    backgroundColor: "#1E88E5",
    borderRadius: 2,
    marginHorizontal: 2,
  },
  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000102ff",
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1C1C1E",
    marginTop: 16,
  },
  subHeader: {
    color: "#6C757D",
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    elevation: 1,
    marginBottom: 16,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14 },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionHeader: {
    fontWeight: "600",
    color: "#1C1C1E",
    fontSize: 16,
  },
  seeAll: {
    color: "#1E88E5",
    fontWeight: "500",
    fontSize: 14,
  },
  myPlaylistsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  playlistCard: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    marginRight: 10,
    elevation: 2,
  },
  iconContainer: {
    alignSelf: "flex-start",
    marginBottom: 10,
    width: 130,
    height: 80,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  playlistTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
    marginBottom: 4,
    textAlign: "left",
  },
  playlistInfo: {
    fontSize: 12,
    color: "#6C757D",
    textAlign: "left",
  },
  playlistDate: {
    fontSize: 11,
    color: "#A0A0A0",
    marginTop: 2,
    textAlign: "left",
  },
  createButton: {
    borderWidth: 1,
    borderColor: "#D0D8E0",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    backgroundColor: "#fff",
  },
  createText: {
    color: "#1E88E5",
    fontWeight: "600",
    marginLeft: 8,
  },
  docCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  docLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  squareIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  docTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1C1C1E",
    textAlign: "left",
  },
  docEpisodes: {
    fontSize: 13,
    color: "#6C757D",
    textAlign: "left",
  },
  episodeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
});

export default PlaylistScreen;

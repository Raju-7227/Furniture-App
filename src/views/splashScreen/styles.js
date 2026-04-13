import { StatusBar, StyleSheet } from "react-native";
import { Colors } from "../../assets/styles/Colors";
import { Fonts } from "../../assets/styles/FontFamily";


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D8D8D8',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  textContainer: {
    paddingTop: StatusBar.currentHeight + 20,
    paddingHorizontal: 28,
    paddingRight: 60,
  },
  headlineText: {
    fontSize: 25,
    fontFamily: Fonts.semiBold,
    color: Colors.black,
    lineHeight: 32,
    letterSpacing: 0.2,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingBottom: 80,
  },
  getStartedBtn: {
    backgroundColor: Colors.green,
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 15,
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  getStartedText: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: Colors.black,
    letterSpacing: 0.3,
  },
});

export default styles;
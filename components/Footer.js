import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { phoneUrl, shop, socialLinks } from '../data/shop';
import { colors, fonts } from '../theme';
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon } from './Icons';

function Title({ children }) {
  return (
    <View style={styles.titleBox}>
      <Text accessibilityRole="header" style={styles.title}>{children}</Text>
      <View style={styles.titleLine} />
    </View>
  );
}

function ContactRow({ icon: Icon, text, url }) {
  return (
    <Pressable
      accessibilityRole={url ? 'link' : 'text'}
      disabled={!url}
      hitSlop={{ top: 6, bottom: 6 }}
      onPress={() => Linking.openURL(url)}
      style={styles.contactRow}
    >
      <View style={styles.contactIcon}>
        <Icon size={17} color={colors.primary} />
      </View>
      <Text style={styles.contactText}>{text}</Text>
    </Pressable>
  );
}

function SocialButton({ icon: Icon, label, url }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={() => url && Linking.openURL(url)}
      style={({ pressed }) => [styles.socialButton, pressed && styles.socialPressed]}
    >
      {({ pressed }) => <Icon size={21} color={pressed ? colors.surface : colors.primary} />}
    </Pressable>
  );
}

export default function Footer() {
  return (
    <View style={styles.footer}>
      <View style={styles.section}>
        <Title>Bize Ulaşın</Title>
        <View style={styles.contact}>
          <ContactRow icon={PinIcon} text={shop.address} />
          <ContactRow icon={PhoneIcon} text={shop.phone} url={phoneUrl} />
          {shop.email !== '' && <ContactRow icon={MailIcon} text={shop.email} url={`mailto:${shop.email}`} />}
        </View>
      </View>

      <Image
        source={require('../assets/images/logo.webp')}
        accessibilityLabel={shop.name}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.section}>
        <Title>Bizi Takip Edin!</Title>
        <View style={styles.social}>
          <SocialButton icon={FacebookIcon} label="Facebook" url={socialLinks.facebook} />
          <SocialButton icon={InstagramIcon} label="Instagram" url={socialLinks.instagram} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    gap: 28,
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderTopWidth: 2,
    borderTopColor: colors.softLine,
    backgroundColor: colors.footer,
  },
  section: {
    alignItems: 'center',
  },
  titleBox: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  title: {
    color: colors.primary,
    fontFamily: fonts.headingBold,
    fontSize: 23,
  },
  titleLine: {
    width: 44,
    height: 1,
    backgroundColor: colors.primaryBorder,
  },
  contact: {
    gap: 10,
  },
  contactRow: {
    flexDirection: 'row',
    gap: 10,
  },
  contactIcon: {
    paddingTop: 2,
  },
  contactText: {
    flexShrink: 1,
    color: colors.text,
    fontSize: 14,
    lineHeight: 21,
  },
  logo: {
    width: 151,
    height: 110,
  },
  social: {
    flexDirection: 'row',
    gap: 14,
  },
  socialButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: 22,
    backgroundColor: colors.surface,
  },
  socialPressed: {
    backgroundColor: colors.primary,
  },
});

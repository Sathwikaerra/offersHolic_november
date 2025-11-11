import { Image, Platform, StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect, useLayoutEffect, useState } from 'react'
import { COLORS, FONT } from '@/constants/theme'
import { Button } from '@/components/ui/Button'
import { router, Stack, useNavigation } from 'expo-router'
import themeStyles from '@/styles'
import AsyncStorage from '@react-native-async-storage/async-storage'

const landingScreen = () => {
  const navigation = useNavigation()
  const [checkingAuth, setCheckingAuth] = useState(true)

  useLayoutEffect(() => {
    navigation.setOptions({
      animationDuration: Platform.OS === "android" ? undefined : 200,
    })
  }, [])

  // 👉 Check admin login on mount
  useEffect(() => {
    const checkAdminLogin = async () => {
      try {
        const adminInfo = await AsyncStorage.getItem("adminInfo")
        if (adminInfo) {
          const parsed = JSON.parse(adminInfo)
          if (parsed?.role === "admin") {
            // ✅ Already logged in → go to admin dashboard
            router.replace("/admin/home")
            return
          }
        }
      } catch (error) {
        console.log("Error checking admin login:", error)
      } finally {
        setCheckingAuth(false)
      }
    }

    checkAdminLogin()
  }, [])

  // 👉 Secret long press handler for Admin login
  // const handleAdminSecret = () => {
  //   router.push('/auth/adminLoginScreen')
  // }

  if (checkingAuth) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    )
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <View style={{ flex: 1 }}>
        <View style={{ flex: 3 / 4, justifyContent: 'center', alignItems: 'center' }}>
          <TouchableOpacity >
            <Image
              source={require('@/assets/images/adaptive_icon.png')}
              style={{ width: 100, height: 100, resizeMode: 'contain', borderRadius: 16 }}
            />
          </TouchableOpacity>
        </View>
        <View style={{ flex: 2 / 4, justifyContent: 'center', backgroundColor: COLORS.primary, alignItems: 'center', borderTopLeftRadius: 25, borderTopRightRadius: 25 }}>
          <View style={{ flex: 1 / 2, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={[themeStyles.heading, { color: COLORS.white }]}>Welcome to OffersHolic</Text>
            <Text style={{ color: COLORS.white, fontFamily: FONT.regular, fontSize: 16, fontWeight: '400' }}>Login to your account</Text>
          </View>
          <View style={{ flex: 1 / 2, width: "100%", padding: 20, gap: 6, justifyContent: 'center', alignItems: 'center' }}>
            <View style={{ width: '100%' }}>
              <Button
                onPress={() => router.push('/auth/loginScreen')}
                variant={'white'}
                label="Login"
              />
            </View>
            <View style={{ width: '100%' }}>
              <Button
                onPress={() => router.push('/auth/registerScreen')}
                variant={'default'}
                label="Create an Account"
              />
            </View>
          </View>
        </View>
      </View>
    </>
  )
}

export default landingScreen

const styles = StyleSheet.create({})

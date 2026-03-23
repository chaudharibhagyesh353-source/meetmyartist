/**
 * Meet My Artist App
 * React Native Android App
 */

import React from 'react';
import {StatusBar, View, StyleSheet} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';

function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        {/* Configuring the StatusBar here ensures the top bar 
          perfectly matches your #08061A background everywhere.
        */}
        <StatusBar 
          barStyle="light-content" 
          backgroundColor="#08061A" 
          translucent={false}
        />
        
        {/* A root View with your brand color prevents 
          white flickering during navigation transitions.
        */}
        <View style={styles.rootContainer}>
          <AppNavigator />
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#08061A',
  },
});

export default App;
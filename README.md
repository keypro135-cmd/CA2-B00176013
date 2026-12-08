Project Overview

CrowdSense is a mobile application developed for the Mobile Application Development CA2 assignment at TU Dublin.

The application allows users to report and view events happening around the city. Users can select a location on an interactive map, choose an event category, add a description and save the event to Firebase.

The main purpose of CrowdSense is to help users stay informed about events and situations in their surrounding area.

Features

Interactive map centred on Dublin.

Create events by selecting a location on the map.

Choose from five event categories: Concert, Protest, Crowd, Road closure and Danger.

Add an optional event description.

Save and retrieve events using Firebase Firestore.

View event details by selecting a map marker.

Mark events as completed.

Automatically remove completed events from the map.

Display active and completed events in a list.

Input validation and error handling.

Technologies Used

JavaScript

React Native

Expo

React Hooks (useState and useEffect)

Firebase Firestore

React Native Maps

Project Structure

App.js - Main application logic, state management and Firebase operations.

screens/MapScreen.js - Interactive map, event markers and event details.

screens/AddEventScreen.js - Event creation form.

firestoreConfig.js - Firebase configuration.

package.json - Project dependencies and scripts.

Installation

Clone the repository.

Install the project dependencies:

npm install

Start the application:

npx expo start

Open the application using Expo Go on a mobile device or an Android/iOS emulator.

How to Use

Press and hold a location on the map.

Select Add Event.

Choose an event category.

Enter an optional description.

Press Save.

Select an existing map marker to view event details.

Mark the event as completed when it is no longer active.

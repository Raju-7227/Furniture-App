import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../assets/styles/Colors';

const Rating = ({ rating = 0, size = 20 }) => {
  const roundedRating = Math.round(rating * 2) / 2;

  return (
    <View style={{ flexDirection: 'row' }}>
      {Array.from({ length: 5 }).map((_, index) => {
        const starNumber = index + 1;

        if (roundedRating >= starNumber) {
          // Full star
          return (
            <Icon
              key={index}
              name="star"
              size={size}
              color="#FFA500"
            />
          );
        } else if (roundedRating + 0.5 === starNumber) {
          // Half star
          return (
            <View key={index} style={{ position: 'relative' }}>
              {/* Empty star */}
              <Icon
                name="star-border"
                size={size}
                color="#ccc"
              />

              {/* Half filled overlay */}
              <View
                style={{
                  position: 'absolute',
                  width: size / 2,
                  overflow: 'hidden',
                }}
              >
                <Icon
                  name="star"
                  size={size}
                  color={Colors.starColor}
                />
              </View>
            </View>
          );
        } else {
          // Empty star
          return (
            
            <Icon
              key={index}
              name="star"
              size={size}
              color={Colors.emptyStarColor}
            />
          );
        }
      })}
    </View>
  );
};

export default Rating;
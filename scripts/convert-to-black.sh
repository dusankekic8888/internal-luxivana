#!/bin/bash

# Script to convert all colors to black across the application

echo "Converting all colors to black..."

# Color mappings for conversion
declare -A color_map
color_map=(
    ["emerald"]="black"
    ["green"]="black"
    ["blue"]="black"
    ["red"]="black"
    ["yellow"]="black"
    ["purple"]="black"
    ["indigo"]="black"
    ["pink"]="black"
    ["rose"]="black"
    ["cyan"]="black"
    ["amber"]="black"
    ["lime"]="black"
    ["violet"]="black"
    ["sky"]="black"
    ["slate"]="gray"
    ["gray"]="gray"
    ["zinc"]="gray"
    ["neutral"]="gray"
    ["stone"]="gray"
    ["orange"]="black"
    ["teal"]="black"
    ["lightblue"]="black"
)

# Process all TypeScript and JavaScript files
find . -name "*.tsx" -o -name "*.ts" -o -name "*.jsx" -o -name "*.js" | while read file; do
    echo "Processing: $file"
    
    # Convert color classes to black equivalents
    for color in "${!color_map[@]}"; do
        target="${color_map[$color]}"
        
        # Convert text colors
        sed -i '' "s/text-${color}-[0-9]\+/text-${target}/g" "$file"
        
        # Convert background colors
        sed -i '' "s/bg-${color}-[0-9]\+/bg-${target}/g" "$file"
        
        # Convert border colors
        sed -i '' "s/border-${color}-[0-9]\+/border-${target}/g" "$file"
        
        # Convert ring colors
        sed -i '' "s/ring-${color}-[0-9]\+/ring-${target}/g" "$file"
        
        # Convert from/to gradient colors
        sed -i '' "s/from-${color}-[0-9]\+/from-${target}/g" "$file"
        sed -i '' "s/to-${color}-[0-9]\+/to-${target}/g" "$file"
        
        # Convert via gradient colors
        sed -i '' "s/via-${color}-[0-9]\+/via-${target}/g" "$file"
    done
    
    # Special handling for specific colors to maintain some visual distinction
    # Keep white backgrounds and borders
    sed -i '' "s/bg-black-50/bg-gray-100/g" "$file"
    sed -i '' "s/bg-black-100/bg-gray-100/g" "$file"
    sed -i '' "s/border-black-50/border-gray-200/g" "$file"
    sed -i '' "s/border-black-100/border-gray-200/g" "$file"
    sed -i '' "s/border-black-200/border-gray-300/g" "$file"
    
    # Convert gradient backgrounds to simpler black variants
    sed -i '' "s/bg-gradient-to-r from-black to-black/bg-black/g" "$file"
    sed -i '' "s/bg-gradient-to-r from-gray to-black/bg-gradient-to-r from-gray-100 to-black/g" "$file"
done

echo "Color conversion complete!"
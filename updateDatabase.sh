#!/bin/bash

cd sempi5

# Remove the last migration
echo "Removing the last migration..."
rm -rf ./Migrations

# Add a new migration
echo "Adding a new migration..."
dotnet ef migrations add InitialCreate

# Delete the table
echo "Deleting the table..."
mysql -u root -pDyz7i19fOCRv -h vsgate-s1.dei.isep.ipp.pt -P 11365 -e "DROP DATABASE gil; CREATE DATABASE gil;"

# Update the database
echo "Updating the database..."
dotnet ef database update

cd ..

echo "Migration update completed successfully!"

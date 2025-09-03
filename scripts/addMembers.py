import csv
import requests

def process_csv(file_path, api_endpoint):
    with open(file_path, 'r') as file:
        csv_reader = csv.DictReader(file)
        for row in csv_reader:
            try:
                response = requests.post(api_endpoint, json=row)
                if response.ok:
                    print(f'Team added successfully: {row["teamName"]} for {row["projectName"]}')
                else:
                    print(f'Failed to add team: {row["teamName"]} for {row["projectName"]}')
            except requests.RequestException as e:
                print(f'Error making API call: {e}')

csv_file_path = input('path/to/your/file.csv: ')
api_url = 'http://localhost:4000/api/projects/addTeam'
accessToken = input('Enter your access token: ')
custom_headers = {'Content-Type': 'application/json', 'Authorization': 'Bearer {accessToken}'}

process_csv(csv_file_path, api_url)
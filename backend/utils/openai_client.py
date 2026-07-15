import openai
from flask import current_app

def ask_openai(message):
    openai.api_key = current_app.config['OPENAI_API_KEY']
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "You are a career mentor for Kashmir students."},
            {"role": "user", "content": message}
        ],
        max_tokens=200
    )
    return response.choices[0].message.content.strip()

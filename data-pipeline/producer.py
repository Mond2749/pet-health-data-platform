import os
import tweepy
from kafka import KafkaProducer
import json

# 트위터API Key

BEARER_TOKEN = os.environ["TWITTER_BEARER_TOKEN"]

# 사용할 topic
topic_name="twitter"

class StdOutListener(tweepy.StreamingClient):
    def on_data(self, data):
        raw_data = json.loads(data)
        producer.send(topic_name, raw_data["data"]["text"].encode('utf-8'))
        return True
    def on_error(self, status):
        print (status)

producer = KafkaProducer(bootstrap_servers=os.getenv("KAFKA_BOOTSTRAP_SERVERS", "localhost:29092"))

client = StdOutListener(BEARER_TOKEN)

# 스트림 규칙 추가
client.add_rules(tweepy.StreamRule(value="동물복지"))

# 스트림 시작
client.filter(tweet_fields=["lang", "created_at"])
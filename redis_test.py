import redis

# Connection parameters provided for the Nexus Aeternum environment
r = redis.Redis(
    host='redis-13631.c1.us-central1-2.gce.cloud.redislabs.com',
    port=13631,
    decode_responses=True,
    username="default",
    password="il0NMawy0L6VST82GSg0Ncv3yAzkYQc5",
)

try:
    success = r.set('foo', 'bar')
    print(f"Set 'foo' to 'bar': {success}")

    result = r.get('foo')
    print(f"Retrieved Result: {result}")
    
    # Clean up test key
    r.delete('foo')
    print("Connection test successful.")
except Exception as e:
    print(f"Connection failed: {e}")

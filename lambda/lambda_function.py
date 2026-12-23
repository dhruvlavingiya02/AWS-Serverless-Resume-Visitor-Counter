
import json
import boto3

# Connect to DynamoDB
dynamodb = boto3.resource('dynamodb')

# Select database table
table = dynamodb.Table('VisitorCounter')

def lambda_handler(event, context):

    # Increase visitor count by 1
    response = table.update_item(
        Key={
            'VisitorId': 'visit_count'
        },
        UpdateExpression='ADD #count :inc',
        ExpressionAttributeNames={
            '#count': 'count'
        },
        ExpressionAttributeValues={
            ':inc': 1
        },
        ReturnValues='UPDATED_NEW'
    )

    # Get updated visitor count
    count = response['Attributes']['count']

    # Return result to website
    return {
        'statusCode': 200,
        'headers': {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        },
        'body': json.dumps({
            'visitors': int(count)
        })
    }

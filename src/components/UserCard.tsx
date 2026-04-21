import { useState } from 'react'

interface UserCardProps {
    name: string
    age: number
    email: string
}

function UserCard({ name, age, email }: UserCardProps) {
    const [isVisible, setIsVisible] = useState(true)
    return (
        <div className="user-card">
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'göm info' : 'visa info'}
            </button>

            {isVisible && (
                <>
                    <p>Name: {name}</p>
                    <p>Age: {age}</p>
                    <p>Email: {email}</p>
                </>
            )}
        </div>
    )
}

export default UserCard

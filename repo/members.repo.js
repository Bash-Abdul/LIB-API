const members = []

export function getAllMembers(){
    return [...members]
}

export function createMember(data){
    const member = {
        id: members.length + 1,
        ...data,
        borrowedBooks: [],
        borrowedHistory: [],
    }

    members.push(member)

    return member
}

export function getMember(id){
    return members.find(m => Number(m.id) === id)
}

export function getMemberEmail(email){
    return members.find(m => m.email === email)
}

export function deleteMember(id){
    const memberIndex = members.findIndex(m => m.id === id)
    if (memberIndex === -1) return null

    members.splice(memberIndex, 1)
    return true
}

export function updateMember(id, updates){
    const memberIndex = members.findIndex(m => m.id === id);

    if (memberIndex === -1) return null

    members[memberIndex] = {
        ...members[memberIndex],
        ...updates
    }

    return members[memberIndex]
}

export function resetMembers(){
    members.length = 0
}
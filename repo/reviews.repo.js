const format = {
    id: 1,
    bookId: 1,
    memberId: 1,
    rating: 4,
    comment: "Great Read",
    createdAt: new Date().toISOString()
}

const reviews = []
let nextId = 1

export function createReview(data){
    const review = {
        id: nextId++,
        ...data,
        createdAt: new Date().toISOString()
    }

    reviews.push(review)

    return review
}

export function getReviewByMemberandBookId(memberId, bookId){
    return reviews.find(review => review.memberId === memberId && review.bookId === bookId)
}

export function getReviewByBookId(bookId){
    return reviews.filter(review => review.bookId === bookId)
}

export function getReviewByMemberId(memberId){
    return reviews.filter(review => review.memberId === memberId)
}

export function getReviewById(reviewId){
    return reviews.find(r => r.id === reviewId)
}

export function deleteReview(reviewId){
    const reviewIndex = reviews.findIndex(r => r.id === reviewId)
    if (reviewIndex === -1) return null

    reviews.splice(reviewIndex, 1)
    return true
}

export function resetReview(){
    reviews.length = 0
}